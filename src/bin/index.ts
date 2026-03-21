#!/usr/bin/env node
import { Command } from "commander";
import { registerCreateCommand } from "../commands/create.command";
import { registerModuleCommand } from "../commands/module.command";
import { printBanner } from "../core/console/ui";

const program = new Command();

printBanner();

program
  .name("roque")
  .description("CLI de Jonathan Roque para crear servidores backend con estilo propio")
  .version("1.0.0");

registerCreateCommand(program);
registerModuleCommand(program);

program.parseAsync(process.argv);
