# Bia Components MCP Server

MCP (Model Context Protocol) server that exposes the Bia Design System components for use in **Lovable** and other AI-powered tools.

## What it does

This server provides 4 MCP tools:

| Tool | Description |
|------|-------------|
| `list_components` | Lists all 18 Bia components with descriptions, props, and usage examples |
| `get_component` | Returns full source code (TSX + SCSS) for a specific component |
| `get_all_components_code` | Returns source code for ALL components at once |
| `get_design_system` | Returns design tokens, CSS variables, and color palette |

## Connect to Lovable

1. Deploy this server (see below)
2. In Lovable: **Settings → MCP Servers → Add MCP Server**
3. Set **Server name**: `Bia Components`
4. Set **Server URL**: `https://your-deployed-url.com/mcp`
5. Set **Authentication**: `No authentication`
6. Click **Add server**

## Local Development

```bash
cd mcp-server
npm install
npm run dev
```

The server runs at `http://localhost:3000`. MCP endpoint is at `http://localhost:3000/mcp`.

## Deploy to Railway

1. Push this repo to GitHub
2. Create a new project on [Railway](https://railway.app)
3. Connect your GitHub repo
4. Set the **Dockerfile path** to `mcp-server/Dockerfile`
5. Set the **Root directory** to the parent folder (where the components are)
6. Railway will auto-deploy and give you a public URL

## Deploy to Render

1. Push this repo to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Connect your GitHub repo
4. Set **Dockerfile path**: `mcp-server/Dockerfile`
5. Set **Docker context**: `.` (root)
6. Deploy — Render provides a public URL

## Deploy to Fly.io

```bash
# From the parent directory (where components are)
fly launch --dockerfile mcp-server/Dockerfile
fly deploy
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | HTTP port |
| `COMPONENTS_DIR` | `../` (relative to src) | Path to the components directory |

## Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Server info and available tools |
| `/mcp` | POST | MCP protocol endpoint (Streamable HTTP) |
| `/health` | GET | Health check |
