export function capitalizeName(name: string) {
  return name.replace(/\b(\w)/g, s => s.toUpperCase());
}