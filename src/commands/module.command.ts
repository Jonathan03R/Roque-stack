import { Command } from "commander";
import { createModuleUseCase } from "../application/use-cases/create-module.use-case";
import { askForCreateModuleInput } from "../core/prompts/create-module.prompt";

type ModuleCommandOptions = {
  path?: string;
};

export function registerModuleCommand(program: Command): void {
  program
    .command("module")
    .description("Crea un modulo feature con controller, services, schemas y route")
    .argument("[name]", "Nombre del modulo. Ejemplo: usuario")
    .option("-p, --path <path>", "Ruta del proyecto donde se agregara el modulo")
    .action(async (moduleName: string | undefined, options: ModuleCommandOptions) => {
      const answers = await askForCreateModuleInput({
        moduleName,
        projectPath: options.path,
      });

      createModuleUseCase(answers);
    });
}
