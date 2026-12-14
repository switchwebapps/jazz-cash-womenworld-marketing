const VALID_PK_PREFIXES = new Set([
    // Jazz
    "0300", "0301", "0302", "0303", "0304", "0305", "0306", "0307", "0308", "0309",
    "0320", "0321", "0322", "0323", "0324", "0325", "0326", "0327", "0328", "0329",
    // Zong
    "0310", "0311", "0312", "0313", "0314", "0315", "0316", "0317", "0318", "0319",
    "0370", "0371",
    // Ufone
    "0330", "0331", "0332", "0333", "0334", "0335", "0336", "0337", "0338", "0339",
    // Telenor
    "0340", "0341", "0342", "0343", "0344", "0345", "0346", "0347", "0348", "0349",
    // SCOM
    "0355",
  ]);
  
  function toLocalMsisdn(msisdn: string): string {
    const digits = msisdn.replace(/\D/g, "");
    if (digits.startsWith("92") && digits.length >= 12) {
      return "0" + digits.slice(2);
    }
    if (digits.startsWith("3") && digits.length === 10) {
      return "0" + digits;
    }
    return digits;
  }
  
  /** True when number starts with an allowed Pakistan mobile prefix. */
  export function isValidPakistanMobilePrefix(msisdn: string): boolean {
    const local = toLocalMsisdn(msisdn);
    if (!/^03\d{9}$/.test(local)) return false;
    return VALID_PK_PREFIXES.has(local.slice(0, 4));
  }
  