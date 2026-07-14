const { readFileSync } = require("node:fs");
const { resolve, join } = require("node:path");
const { Command } = require("commander");

const Client = require("ssh2-sftp-client");

const program = new Command();

/**
 *
 * @param {string} value
 * @returns
 */
function myStringParse(value) {
  if (value.startsWith("C:/Program Files/Git")) {
    return value.replace("C:/Program Files/Git", "");
  }
  return value;
}

/**
 * @param {string} destination
 * @param {string} source
 * @param {{
 *  host: string,
 *  port: string,
 *  username: string,
 *  key: string
 * }} options
 */
async function pushDirHandle(destination, source, options) {
  const sshKeyPath = join(process.env.HOME, ".ssh", options.key);
  const sftpServerConfig = {
    host: options.host,
    port: options.port,
    username: options.username,
    privateKey: readFileSync(sshKeyPath),
  };
  const sftpClient = new Client();
  try {
    await sftpClient.connect(sftpServerConfig);

    sftpClient.on("upload", (info) => {
      console.log(`\x1b[32mUploaded ${info.source}\x1b[0m`);
    });

    console.log("Connect to sftp server success. Start transferring...")
    return await sftpClient.uploadDir(source, destination)
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Put directory to sftp server successfully !")
    await sftpClient.end();
  }
}

program
  .name("sftp-client-push-util")
  .description(
    "CLI to help you push static build folder to the desire sftp server",
  )
  .version("0.0.1");

program
  .command("pushDir")
  .description("Push source directory to the desire directory in sftp server")
  .argument(
    "<destination>",
    "destination directory path in the sftp server that will be the place to push all your files",
    myStringParse,
  )
  .argument(
    "[source]",
    "source path in your host system, default to './out'",
    resolve("out"),
  )
  .requiredOption("-h, --host <host>", "sftp host")
  .requiredOption("-p, --port <port>", "sftp port")
  .requiredOption("-u, --username <username>", "sftp username")
  .requiredOption(
    "-k, --key <key_name>",
    "sftp keyname that exist in .ssh directory of your host",
  )
  .action(pushDirHandle);

program.parse();
