import { printSection } from "../console/ui";
import { PromptSession } from "./prompt";

type CreateModulePromptInput = {
  moduleName?: string;
  projectPath?: string;
};

type CreateModulePromptOutput = {
  moduleName: string;
  projectPath?: string;
};

export async function askForCreateModuleInput(
  input: CreateModulePromptInput,
): Promise<CreateModulePromptOutput> {
  printSection(
    "Modo Module",
    "Vamos a sembrar un feature nuevo con route, controller, services y schemas para que tu proyecto siga limpio y serio.",
  );

  const prompt = new PromptSession();

  try {
    const moduleName = input.moduleName ?? (await prompt.askText("Nombre del modulo", "usuario"));
    const projectPath =
      input.projectPath ?? (await prompt.askText("Ruta del proyecto", process.cwd()));

    return {
      moduleName, 
      projectPath,
    };
  } finally {
    prompt.close();
  }
}
