import fs from 'node:fs'
import path from "node:path"

const cwd = process.cwd()
const contactPath = path.join(cwd, "data", "contact.json")


export const addMessage = (email, message) => {
    // console.log(email, message)

    const dataDir = path.dirname(contactPath);
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    if (!fs.existsSync(contactPath)) {
        fs.writeFileSync(contactPath, "[]", "utf-8");
    }

    const newMessage = {
        email: email,
        message: message,
        date: new Date().toISOString(),
    };

    const fileContent = fs.readFileSync(contactPath, "utf-8")
    const messages = JSON.parse(fileContent);

    messages.push(newMessage);

    fs.writeFileSync(contactPath, JSON.stringify(messages, null, 2), "utf-8");

    console.log("Message enregistré:", newMessage);
}
