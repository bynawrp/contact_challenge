import http from "http";
import dotenv from "dotenv"
import pug from "pug"
import path from "path"
import querystring from "node:querystring";

import { addMessage } from "./controller/message.controller.js";

const cwd = process.cwd()
const viewPath = path.join(cwd, "view")

dotenv.config()

const hostname = process.env.APP_LOCALHOST
const port = process.env.APP_PORT

const menuItems = [
	{ path: '/', title: 'Home', isActive: true },
	{ path: '/about-me', title: 'About', isActive: false },
	{ path: '/references', title: 'References', isActive: false },
	{ path: '/contact-me', title: 'Contact', isActive: false },
];


const server = http.createServer((req, res) => {
	const url = req.url.replace("/", "")

	if (url === "favicon.ico") {
		res.writeHead(200, {
			"Content-Type": "image/x-icon"
		})
		res.end()
		return
	}

	if (url === "") {
		let html

		try {
			html = pug.renderFile(path.join(viewPath, "home.pug"), { menuItems, pretty: true })
			console.log(html)
		} catch (e) {
			console.error(e)
			process.exit(0)
		}

		res.writeHead(200, {
			"content-type": "text/html"
		})
		res.end(html)
		return
	}

	if (url === "contact-me") {
		let html

		try {
			html = pug.renderFile(path.join(viewPath, "contact.pug"), { menuItems, pretty: true })
			console.log(html)
		} catch (e) {
			console.error(e)
			process.exit(0)
		}

		res.writeHead(200, {
			"content-type": "text/html"
		})
		res.end(html)
		return
	}

	if (url === "contact" && req.method == "POST") {
		let body = ''

		req.on('data', data => {
			body += data
		})

		req.on('end', () => {
			const params = querystring.parse(body)
			// console.log(params)

			addMessage(params.email, params.message)

			res.writeHead(302, { 'Location': '/' })
			res.end()
		})
		return
	}



	res.writeHead(200, { 'Content-Type': 'text/plain' });
	res.end("Page Inconnu !");
});


server.listen(port, hostname, () => {
	console.log(`Server running at http://${hostname}:${port}/`);
});