// Pure rules for the iDroid compatibility check. No UI here, so it can be tested directly.
// Requirements come from the iDroid project README and KNOWN-ISSUES.md (GPL-3.0).
// This module contains no iDroid code. Not affiliated with or endorsed by the iDroid project, Apple or Google.

export type Level = 'pass' | 'warn' | 'block' | 'info';

export type DeviceInput = {
    lse: 'yes' | 'no' | 'unknown';
    kernel: string; // e.g. "5.10", "6.1"
    pacBackport: boolean; // 5.10 kernel with PAC key-control prctl backported
    pauth: 'yes' | 'no' | 'unknown'; // processor has pointer authentication (paca/pacg)
    ramGb: string;
    storageGb: string;
    androidVersion: string;
    gpu: 'adreno' | 'mali' | 'powervr' | 'other' | 'unknown';
};

export type Check = { id: string; label: string; level: Level; note: string };

export const emptyInput: DeviceInput = {
    lse: 'unknown',
    kernel: '',
    pacBackport: false,
    pauth: 'unknown',
    ramGb: '',
    storageGb: '',
    androidVersion: '',
    gpu: 'unknown',
};

function parseKernel(k: string): [number, number] | null {
    const m = k.trim().match(/^(\d+)\.(\d+)/);
    return m ? [Number(m[1]), Number(m[2])] : null;
}

const toNumber = (s: string): number | null => {
    const v = s.trim();
    return /^\d+(\.\d+)?$/.test(v) ? Number(v) : null;
};

// Pure function: turns the form into per-requirement verdicts. Exported for testing.
export function assess(d: DeviceInput): Check[] {
    const checks: Check[] = [];

    // Processor: LSE atomics are a hard requirement.
    if (d.lse === 'no') {
        checks.push({ id: 'lse', label: 'Processor (LSE atomics)', level: 'block',
            note: 'Cores without LSE atomics (such as Cortex-A73 and A53) are not supported. iOS needs about a million of these instructions, and software emulation would be too slow.' });
    } else if (d.lse === 'yes') {
        checks.push({ id: 'lse', label: 'Processor (LSE atomics)', level: 'pass', note: 'LSE atomics present.' });
    } else {
        checks.push({ id: 'lse', label: 'Processor (LSE atomics)', level: 'warn', note: 'Unknown. Check your processor model; the in-app guide also tests this.' });
    }

    // Kernel: 5.13+, or 5.10 with the PAC key-control prctl backported, or 4.19+ when PAuth is absent.
    const kv = parseKernel(d.kernel);
    if (!kv) {
        checks.push({ id: 'kernel', label: 'Linux kernel', level: 'warn', note: 'Enter your kernel version (for example 5.10 or 6.1), from Settings → About phone or `uname -r`.' });
    } else {
        const [maj, min] = kv;
        const newEnough = maj > 5 || (maj === 5 && min >= 13);
        const gki510 = maj === 5 && min === 10 && d.pacBackport;
        const oldNoPac = d.pauth === 'no' && (maj > 4 || (maj === 4 && min >= 19));
        if (newEnough || gki510 || oldNoPac) {
            checks.push({ id: 'kernel', label: 'Linux kernel', level: 'pass', note: `Kernel ${d.kernel} meets the requirement.` });
        } else if (maj === 5 && min === 10) {
            checks.push({ id: 'kernel', label: 'Linux kernel', level: 'block',
                note: '5.10 needs the PAC key-control prctl backported (e.g. Android 5.10 GKI). Without it, only a system update from the device maker can help.' });
        } else {
            checks.push({ id: 'kernel', label: 'Linux kernel', level: 'block',
                note: 'Needs Linux 5.13+, or 4.19+ on a processor without pointer authentication. Only a system update from the device maker can change the kernel.' });
        }
    }

    // Memory: 6 GB needed for iOS, 8 GB recommended, 4 GB experimental.
    const ram = toNumber(d.ramGb);
    if (ram === null) {
        checks.push({ id: 'ram', label: 'Memory (RAM)', level: 'warn', note: 'Enter your RAM in GB. iOS needs 6 GB; 8 GB is recommended.' });
    } else if (ram < 4) {
        checks.push({ id: 'ram', label: 'Memory (RAM)', level: 'block', note: 'Below 4 GB, iOS will not run reliably.' });
    } else if (ram < 6) {
        checks.push({ id: 'ram', label: 'Memory (RAM)', level: 'warn', note: '4 GB support is experimental. Enable memory expansion if your phone has it. Android may stop iOS when memory is low.' });
    } else if (ram < 8) {
        checks.push({ id: 'ram', label: 'Memory (RAM)', level: 'pass', note: 'Meets the 6 GB minimum. 8 GB is recommended.' });
    } else {
        checks.push({ id: 'ram', label: 'Memory (RAM)', level: 'pass', note: 'Meets the 8 GB recommendation.' });
    }

    // Storage: 50 GB free (less with a local IPSW file).
    const storage = toNumber(d.storageGb);
    if (storage === null) {
        checks.push({ id: 'storage', label: 'Free storage', level: 'warn', note: 'Enter free storage in GB. 50 GB is needed (less with a local IPSW file).' });
    } else if (storage < 50) {
        checks.push({ id: 'storage', label: 'Free storage', level: 'warn', note: `You have ${storage} GB free; 50 GB is needed, or less if you use a local IPSW file.` });
    } else {
        checks.push({ id: 'storage', label: 'Free storage', level: 'pass', note: 'Enough free storage.' });
    }

    // Android version and GPU: affect speed, not whether iOS boots.
    const av = toNumber(d.androidVersion);
    if (av === null) {
        checks.push({ id: 'android', label: 'Android version', level: 'info', note: 'Enter your Android version. Vulkan GPU rendering needs Android 11 or later; Android 10 uses CPU rendering.' });
    } else if (av < 11) {
        checks.push({ id: 'android', label: 'Android version', level: 'info', note: 'Android 10 or older: iOS will draw on the CPU (slower). Vulkan GPU rendering needs Android 11+.' });
    } else {
        checks.push({ id: 'android', label: 'Android version', level: 'pass', note: 'Android 11+ allows Vulkan GPU rendering.' });
    }

    const gpuNotes: Record<DeviceInput['gpu'], { level: Level; note: string }> = {
        adreno: { level: 'info', note: 'Adreno: mostly supported. The Snapdragon 7 Gen 4 may fail the GPU check.' },
        mali: { level: 'info', note: 'Mali: GPU rendering tested on several models. Some drivers need guarded fallbacks.' },
        powervr: { level: 'info', note: 'PowerVR C-Series and D-Series are supported on the driver versions named in the project docs.' },
        other: { level: 'info', note: 'Other GPU: iOS would draw on the CPU.' },
        unknown: { level: 'info', note: 'Choose your GPU family to see its status.' },
    };
    checks.push({ id: 'gpu', label: 'GPU', ...gpuNotes[d.gpu] });

    return checks;
}

// Overall verdict from the checks.
export function verdict(checks: Check[]): { title: string; level: Level } {
    if (checks.some(c => c.level === 'block')) return { title: 'Cannot run for now', level: 'block' };
    if (checks.some(c => c.level === 'warn')) return { title: 'Can try, with warnings', level: 'warn' };
    return { title: 'Likely to run', level: 'pass' };
}
