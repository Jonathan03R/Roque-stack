import { Command } from "commander";
import { createProjectUseCase } from "../application/use-cases/create-project.use-case";
import { askForCreateProjectInput } from "../core/prompts/create-project.prompt";

type CreateCommandOptions = {
  install?: boolean;
  path?: string;
};

export function registerCreateCommand(program: Command): void {
  program
    .command("create")
    .description("Crea un proyecto base de Node.js con arquitectura por capas")
    .argument("[name]", "Nombre del proyecto")
    .option("-p, --path <path>", "Directorio base donde se creara el proyecto")
    .action(async (projectName: string | undefined, options: CreateCommandOptions) => {
      const answers = await askForCreateProjectInput({
        projectName,
        basePath: options.path,
        installDependencies: options.install,
      });

      createProjectUseCase(answers);
    });
}
