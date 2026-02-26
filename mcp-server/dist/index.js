import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { COMPONENT_METADATA } from "./metadata.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const COMPONENTS_DIR = process.env.COMPONENTS_DIR || path.resolve(__dirname, "..", "..");
function readFile(filePath) {
    try {
        return fs.readFileSync(filePath, "utf-8");
    }
    catch {
        return "";
    }
}
function loadComponentSource(meta) {
    const dir = path.join(COMPONENTS_DIR, meta.folderName);
    return {
        tsx: readFile(path.join(dir, meta.fileName)),
        scss: readFile(path.join(dir, meta.scssFileName)),
    };
}
const componentNames = COMPONENT_METADATA.map((c) => c.name);
function createServer() {
    const server = new McpServer({
        name: "bia-components",
        version: "1.0.0",
    });
    server.tool("list_components", "List all available Bia Design System components with their descriptions, categories, dependencies, and prop interfaces. Call this first to discover available components before using get_component.", {}, async () => {
        const summary = COMPONENT_METADATA.map((c) => ({
            name: c.name,
            description: c.description,
            category: c.category,
            dependencies: c.dependencies,
            propsInterface: c.propsInterface,
            usage: c.usage,
        }));
        return {
            content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
        };
    });
    server.tool("get_component", "Get the full source code (TSX + SCSS) and usage details for a specific Bia component. Use list_components first to see available names.", {
        component_name: z
            .string()
            .describe(`Component name. Available: ${componentNames.join(", ")}`),
    }, async ({ component_name }) => {
        const meta = COMPONENT_METADATA.find((c) => c.name.toLowerCase() === component_name.toLowerCase() ||
            c.folderName.toLowerCase() === component_name.toLowerCase());
        if (!meta) {
            return {
                content: [
                    {
                        type: "text",
                        text: `Component "${component_name}" not found. Available components: ${componentNames.join(", ")}`,
                    },
                ],
                isError: true,
            };
        }
        const source = loadComponentSource(meta);
        const result = {
            name: meta.name,
            description: meta.description,
            category: meta.category,
            dependencies: meta.dependencies,
            propsInterface: meta.propsInterface,
            usage: meta.usage,
            sourceCode: {
                tsx: source.tsx || "(source file not found on server)",
                scss: source.scss || "(style file not found on server)",
            },
            importExample: `import ${meta.name} from './components/${meta.folderName}/${meta.fileName.replace(".tsx", "")}';`,
        };
        return {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        };
    });
    server.tool("get_all_components_code", "Get the complete source code for ALL Bia components at once. Useful when you need to set up the entire component library in a project. Returns TSX and SCSS for every component.", {}, async () => {
        const allComponents = COMPONENT_METADATA.map((meta) => {
            const source = loadComponentSource(meta);
            return {
                name: meta.name,
                folder: meta.folderName,
                files: {
                    [`${meta.fileName}`]: source.tsx || "(not found)",
                    [`${meta.scssFileName}`]: source.scss || "(not found)",
                },
                dependencies: meta.dependencies,
                importExample: `import ${meta.name} from './components/${meta.folderName}/${meta.fileName.replace(".tsx", "")}';`,
            };
        });
        const indexFile = readFile(path.join(COMPONENTS_DIR, "index.ts"));
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify({
                        indexFile: indexFile || "(not found)",
                        components: allComponents,
                    }, null, 2),
                },
            ],
        };
    });
    server.tool("get_design_system", "Get the Bia Design System design tokens, CSS variables, color palette, and typography information used across all components.", {}, async () => {
        const designSystem = {
            name: "Bia Design System",
            cssVariables: {
                colors: {
                    "--ink-standard": "#363849",
                    "--ink-strong": "#08080a",
                    "--ink-weak": "#6d7193",
                    "--ink-weak-on": "#9ca3af",
                    "--ink-inverse": "#ffffff",
                    "--ink-error": "#ff4242",
                    "--ink-accent": "#472bef",
                    "--background-standard": "#ffffff",
                    "--background-weak": "#f7f8fc",
                    "--background-accent": "#472bef",
                    "--border-standard": "#cecfdb",
                },
                typography: {
                    "--font-family-global": "inherited from project",
                    baseFontSize: "12px-14px",
                    labelFontSize: "12px",
                    titleFontSize: "14px-16px",
                },
                spacing: {
                    borderRadius: "8px (inputs), 12px (tags), 16px (buttons/chips)",
                    inputHeight: "32px",
                    padding: "8px-16px",
                },
            },
            accentColor: "#472bef (purple)",
            severityColors: {
                success: { bg: "#dff9ed", text: "#0a5c2e" },
                error: { bg: "#ffe3e3", text: "#c41c1c" },
                warning: { bg: "#ffede3", text: "#b54708" },
                info: { bg: "#dce8fb", text: "#1849a9" },
            },
            tagColors: {
                default: { bg: "#f5f5f5", text: "#333" },
                primary: { bg: "#e3f2fd", text: "#1976d2" },
                secondary: { bg: "#f3e5f5", text: "#9c27b0" },
                success: { bg: "#e8f5e9", text: "#2e7d32" },
                error: { bg: "#ffebee", text: "#c62828" },
                warning: { bg: "#fff3e0", text: "#e65100" },
                info: { bg: "#e1f5fe", text: "#0277bd" },
                purple: { bg: "#f3e5f5", text: "#7b1fa2" },
                disabled: { bg: "#e0e0e0", text: "#9e9e9e" },
            },
            requiredDependencies: [
                "@mui/material",
                "@mui/x-date-pickers",
                "@fortawesome/react-fontawesome",
                "@fortawesome/pro-regular-svg-icons",
                "@fortawesome/pro-solid-svg-icons",
                "date-fns",
                "react-day-picker",
                "react-lazy-load-image-component",
                "react-pdf",
            ],
            locale: "Spanish (es) — labels and date/time formats default to Spanish",
        };
        return {
            content: [
                { type: "text", text: JSON.stringify(designSystem, null, 2) },
            ],
        };
    });
    return server;
}
const app = express();
app.use(cors());
app.use(express.json());
const BASE_PATH = process.env.BASE_PATH || "";
const router = express.Router();
router.post("/mcp", async (req, res) => {
    try {
        const server = createServer();
        const transport = new StreamableHTTPServerTransport({
            sessionIdGenerator: undefined,
        });
        res.on("close", () => {
            transport.close();
            server.close();
        });
        await server.connect(transport);
        await transport.handleRequest(req, res, req.body);
    }
    catch (error) {
        console.error("MCP request error:", error);
        if (!res.headersSent) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
});
router.get("/mcp", (_req, res) => {
    res.writeHead(405).end(JSON.stringify({ error: "Method not allowed. Use POST for MCP requests." }));
});
router.delete("/mcp", (_req, res) => {
    res.writeHead(405).end(JSON.stringify({ error: "Method not allowed." }));
});
router.get("/health", (_req, res) => {
    res.json({
        status: "ok",
        server: "bia-components-mcp",
        version: "1.0.0",
        components: COMPONENT_METADATA.length,
    });
});
router.get("/", (_req, res) => {
    res.json({
        name: "Bia Components MCP Server",
        description: "MCP server providing Bia Design System components for Lovable and other AI tools",
        version: "1.0.0",
        basePath: BASE_PATH || "/",
        mcpEndpoint: `${BASE_PATH}/mcp`,
        healthEndpoint: `${BASE_PATH}/health`,
        components: COMPONENT_METADATA.length,
        tools: [
            "list_components",
            "get_component",
            "get_all_components_code",
            "get_design_system",
        ],
        instructions: "Connect to this server in Lovable: Settings → MCP Servers → Add Server. Use the server URL with /mcp path and select 'No authentication'.",
    });
});
app.use(BASE_PATH, router);
const PORT = parseInt(process.env.PORT || "3000", 10);
app.listen(PORT, () => {
    console.log(`Bia Components MCP Server running on port ${PORT}`);
    console.log(`  Base path: ${BASE_PATH || "/"}`);
    console.log(`  MCP endpoint: http://localhost:${PORT}${BASE_PATH}/mcp`);
    console.log(`  Health check: http://localhost:${PORT}${BASE_PATH}/health`);
    console.log(`  Components dir: ${COMPONENTS_DIR}`);
    console.log(`  Components loaded: ${COMPONENT_METADATA.length}`);
});
//# sourceMappingURL=index.js.map