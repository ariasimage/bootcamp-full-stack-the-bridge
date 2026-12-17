import process from "node:process"
import os from "node:os"
import path from "node:path"
import fs from "node:fs"

// console.log("\nInformación del proceso:")
// console.log("- Directorio actual:", process.cwd()) // muestra la carpeta donde se está ejecutando el script actual
// console.log("- Versión de node:", process.version) // la version de node
// console.log("- Id del proceso:", process.pid)

// console.log("\nInformación del sistema:")
// console.log("- Sistema operativo:", os.type(), os.release())
// console.log("- Arquitectura:", os.arch())
// console.log("- CUPS:", os.cpus().length)
// console.log(
//   "- Memoria RAM total:",
//   (os.totalmem() / 1024 / 1024 / 1024).toFixed(2),
//   "GB",
// )
// console.log(
//   "- Memoria RAM Libre:",
//   (os.freemem() / 1024 / 1024 / 1024).toFixed(2),
//   "GB",
// )

const reportFolder = path.join(process.cwd(), "reports")
// console.log(reportFolder)

const reportFile = path.join(reportFolder, "system_info.txt")
// console.log(reportFile)

// console.log("\n Gestión de Rutas:")
// console.log("- Carpeta de informes:", reportFolder)
// console.log("- Archivo de destino:", reportFile)

console.log("\nGenerando informe...")

try {
  if (!fs.existsSync(reportFolder)) {
    fs.mkdirSync(reportFolder)
    console.log("Carpeta reports creada")
  }

  const content = `INFORME DE SISTEMA
Generado el: ${new Date().toLocaleString()} 
-------------------
Usuario: ${os.userInfo().username}
Host: ${os.hostname()}
Plataforma: ${os.platform()}
Memoria Libre: ${os.freemem()} bytes
`
  fs.writeFileSync(reportFile, content, "utf-8")
  console.log("Informe guardado con éxito en:", reportFile)

  const data = fs.readFileSync(reportFile, "utf-8")
  console.log("\nContenido del informe guardado:")
  console.log(data)
} catch (error) {
  console.error("Hubo un error procesando archivos:", error.message)
}
