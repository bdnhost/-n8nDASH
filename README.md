# n8nDASH - N8N Automation Dashboard

A modern, responsive dashboard for managing and monitoring n8n workflows with real-time statistics and execution control.

## Features

- 📊 **Real-time Dashboard**: Monitor workflow executions, errors, and performance
- 🔄 **Workflow Management**: Activate/deactivate workflows with one click
- 📈 **Execution Analytics**: Track success rates and execution history
- 🎨 **Modern UI**: Dark theme with RTL support for Hebrew
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🔐 **Secure Integration**: JWT-based authentication with n8n API

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel

## Quick Start

### Prerequisites

- Node.js 18+ 
- n8n instance with API access
- JWT token for n8n API authentication

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/bdnhost/n8nDASH.git
   cd n8nDASH
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your n8n configuration:
   ```env
   VITE_N8N_BASE_URL=http://localhost:5678
   VITE_N8N_API_KEY=your_jwt_token_here
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

### Building for Production

```bash
npm run build
npm run preview
```

## Vercel Deployment

This application is configured for seamless deployment on Vercel:

### Automatic Deployment

1. **Connect to GitHub**
   - Fork this repository
   - Connect your GitHub account to Vercel
   - Import the project from GitHub

2. **Configure Environment Variables**
   In Vercel project settings, add:
   - `VITE_N8N_BASE_URL`: Your n8n instance URL
   - `VITE_N8N_API_KEY`: Your n8n JWT token

3. **Deploy**
   - Vercel will automatically deploy on git push
   - Or trigger manual deployment from Vercel dashboard

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_N8N_BASE_URL` | n8n instance URL (e.g., https://your-n8n.com) | Yes |
| `VITE_N8N_API_KEY` | JWT token for n8n API authentication | Yes |
| `VITE_APP_TITLE` | Application title | No |
| `VITE_APP_VERSION` | Application version | No |

## API Integration

The dashboard integrates with n8n's REST API to:

- 📋 List all workflows
- ⚡ Execute workflows on demand
- 🔄 Toggle workflow activation
- 📊 Fetch execution history and statistics
- 🗂️ Display workflow categories from tags

## Project Structure

```
n8nDASH/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── Header.tsx      # Application header
│   ├── StatsCards.tsx  # Dashboard statistics
│   └── ...             # Other components
├── services/           # API services
│   └── n8nApi.ts      # n8n API integration
├── types.ts           # TypeScript type definitions
├── constants.ts       # Application constants
├── App.tsx           # Main application component
└── ...
```

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - TypeScript type checking
- `npm run type-check` - Additional type checking

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Open an issue on GitHub
- Check the n8n documentation for API details

## Roadmap

- [ ] Real-time notifications
- [ ] Advanced filtering and search
- [ ] Workflow templates
- [ ] Multi-language support
- [ ] Custom dashboard widgets
- [ ] User management
- [ ] Advanced analytics
