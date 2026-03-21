import path from "path";
import { FileSystem } from "../../core/file-system/file-system";
import { buildModuleFiles } from "../../templates/module.template";
import { printSummary } from "../../core/console/ui";

const ROUTE_IMPORT_MARKER = "/* ROQUE_MODULE_IMPORTS */";
const ROUTE_USE_MARKER = "/* ROQUE_MODULE_ROUTES */";

type CreateModuleInput = {
  moduleName: string;
  projectPath?: string;
};

export function createModuleUseCase(input: CreateModuleInput): void {
  const projectRoot = path.resolve(input.projectPath ?? process.cwd());
  const fileSystem = new FileSystem();

  const routesIndexPath = path.join(projectRoot, "src", "routes", "index.ts");

  if (!fileSystem.exists(routesIndexPath)) {
    throw new Error(
      "No se encontro la estructura base del proyecto. Ejecuta este comando dentro del proyecto creado por roque.",
    );
  }

  const moduleTemplate = buildModuleFiles(input.moduleName);
  const moduleRoot = path.join(projectRoot, "src", "modules", moduleTemplate.moduleDirectory);

  if (fileSystem.exists(moduleRoot)) {
    throw new Error(`El modulo ya existe: ${moduleTemplate.moduleDirectory}`);
  }

  fileSystem.ensureDirectory(moduleRoot);

  for (const file of moduleTemplate.files) {
    fileSystem.writeFile(path.join(projectRoot, file.path), file.content, {
      overwrite: false,
    });
  }

  const routesIndexContent = fileSystem.readFile(routesIndexPath);
  const updatedRoutesIndex = injectBeforeMarker(
    injectBeforeMarker(routesIndexContent, ROUTE_IMPORT_MARKER, moduleTemplate.routeImport),
    ROUTE_USE_MARKER,
    moduleTemplate.routeUsage,
  );
  fileSystem.writeFile(routesIndexPath, updatedRoutesIndex);

  printSummary("MODULO LISTO PARA TRABAJAR", [
    `Modulo creado: ${moduleTemplate.moduleDirectory}`,
    `Route registrada en: ${routesIndexPath}`,
    `Capas generadas: controller, services, schemas`,
  ]);
}

function injectBeforeMarker(content: string, marker: string, snippet: string): string {
  if (!content.includes(marker)) {
    throw new Error(`No se encontro el marcador ${marker}`);
  }

  if (content.includes(snippet)) {
    return content;
  }

  return content.replace(marker, `${snippet}\n${marker}`);
}
