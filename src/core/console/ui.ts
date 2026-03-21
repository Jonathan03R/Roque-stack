const colors = {
  cyan: "\u001b[36m",
  green: "\u001b[32m",
  red: "\u001b[31m",
  magenta: "\u001b[35m",
  yellow: "\u001b[33m",
  white: "\u001b[37m",
  reset: "\u001b[0m",
};

export function printBanner(): void {
  const lines = [
    `${colors.green} _  .-')                  .-')                  ('-.         .-') _    .-')    ${colors.reset}`,
    `${colors.green}( \\( -O )               .(  OO)               _(  OO)       (  OO) )  ( OO ).  ${colors.reset}`,
    `${colors.green} ,------. .-'),-----.  (_)---\\_)  ,--. ,--.  (,------.      /     '._(_)---\\_) ${colors.reset}`,
    `${colors.green} |   /\`. ( OO'  .-.  ' '  .-.  '  |  | |  |   |  .---'      |'--...__/    _ |  ${colors.reset}`,
    `${colors.green} |  /  | /   |  | |  |,|  | |  |  |  | | .-') |  |          '--.  .--\\  :\` \`.  ${colors.reset}`,
    `${colors.green} |  |_.' \\_) |  |\\|  (_|  | |  |  |  |_|( OO (|  '--.          |  |   '..\`''.) ${colors.reset}`,
    `${colors.green} |  .  '.' \\ |  | |  | |  | |  |  |  | | \`-' /|  .--'          |  |  .-._)   \\ ${colors.reset}`,
    `${colors.green} |  |\\  \\   \`'  '-'  ' '  '-'  '-('  '-'(_.-' |  \`---.         |  |  \\       / ${colors.reset}`,
    `${colors.green} \`--' '--'    \`-----'   \`-----'--' \`-----'    \`------'         \`--'   \`-----'  ${colors.reset}`,
    "",
    `${colors.cyan}CLI de Jonathan Roque para levantar backends con identidad.${colors.reset}`,
    `${colors.white}CONTACTO Y REDES${colors.reset}`,
    `${colors.white}correo   : jonathanjesusroquegonzales@gmail.com${colors.reset}`,
    `${colors.white}telefono : +51 980698583${colors.reset}`,
    `${colors.white}github   : github.com/Jonathan03R${colors.reset}`,
    `${colors.white}linkedin : linkedin.com/in/jonathan-jesus-roque-gonzales-b5bb85277${colors.reset}`,
    `${colors.white}instagram: instagram.com/jonathan_roque.dev${colors.reset}`,
    `${colors.white}tiktok   : tiktok.com/@jonathanrq3${colors.reset}`,
  ];

  console.log(`\n${lines.join("\n")}\n`);
}

export function printSection(title: string, message: string): void {
  console.log(`${colors.cyan}>>> ${title.toUpperCase()}${colors.reset}`);
  console.log(`${colors.white}${message}${colors.reset}`);
  console.log("");
}

export function printPromptLine(message: string): void {
  console.log(`${colors.yellow}>> ${message}${colors.reset}`);
}

export function printSuccessLine(message: string): void {
  console.log(`${colors.green}[OK] ${message}${colors.reset}`);
}

export function printSummary(title: string, lines: string[]): void {
  console.log(`${colors.green}${title}${colors.reset}`);

  for (const line of lines) {
    console.log(`${colors.white}- ${line}${colors.reset}`);
  }

  console.log("");
}
