import { printPromptLine, printSection } from "../console/ui";
import { PromptSession } from "./prompt";

type CreateProjectPromptInput = {
  projectName?: string;
  basePath?: string;
  installDependencies?: boolean;
};

type CreateProjectPromptOutput = {
  projectName: string;
  basePath?: string;
  installDependencies: boolean;
};

export async function askForCreateProjectInput(
  input: CreateProjectPromptInput,
): Promise<CreateProjectPromptOutput> {
  printSection(
    "Modo Create",
    "Vamos a fabricar un backend con tu sello: responsabilidades separadas, rutas claras y una base lista para escalar.",
  );

  const prompt = new PromptSession();

  try {
    const projectName =
      input.projectName ?? (await prompt.askText("Nombre del proyecto", "mi-api-roque"));

    const basePath =
      input.basePath ?? (await prompt.askText("Ruta base donde se creara", process.cwd()));

    let installDependencies = input.installDependencies;

    if (installDependencies === undefined) {
      printPromptLine(
        "Puedo dejar Express, CORS, dotenv y TypeScript instalados apenas termine el scaffold.",
      );
      installDependencies = await prompt.askYesNo(
        "Quieres que instale las dependencias base ahora mismo",
        true,
      );
    }

    return {
      projectName,
      basePath,
      installDependencies,
    };
  } finally {
    prompt.close();
  }
}
