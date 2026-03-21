import { execSync } from "child_process";
import path from "path";
import { FileSystem } from "../../core/file-system/file-system";
import { printSuccessLine, printSummary } from "../../core/console/ui";
import { buildProjectFiles } from "../../templates/project.template";

type CreateProjectInput = {
  projectName: string;
  basePath?: string;
  installDependencies: boolean;
};

export function createProjectUseCase(input: CreateProjectInput): void {
  const fileSystem = new FileSystem();
  const projectRoot = path.resolve(input.basePath ?? process.cwd(), input.projectName);

  if (fileSystem.exists(projectRoot) && !fileSystem.isDirectoryEmpty(projectRoot)) {
    throw new Error(`La carpeta ya existe y no esta vacia: ${projectRoot}`);
  }

  fileSystem.ensureDirectory(projectRoot);
  fileSystem.ensureDirectory(path.join(projectRoot, "src", "modules"));

  const files = buildProjectFiles(input.projectName);

  for (const file of files) {
    fileSystem.writeFile(path.join(projectRoot, file.path), file.content, {
      overwrite: false,
    });
  }

  if (input.installDependencies) {
    printSuccessLine("Instalando dependencias base del proyecto...");
    execSync("npm install", {
      cwd: projectRoot,
      stdio: "inherit",
    });
  }

  const nextStep = input.installDependencies ? "npm run dev" : "npm install";

  printSummary("PROYECTO LISTO PARA ROMPERLA", [
    `Proyecto creado en: ${projectRoot}`,
    `Puerto base configurado: 0312`,
    `Dependencias instaladas: ${input.installDependencies ? "si" : "no"}`,
    `Siguiente paso: cd ${input.projectName} && ${nextStep}`,
  ]);
}
