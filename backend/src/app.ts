/**
 * Academic Peer-Help Platform - Backend Entry Point
 *
 * This file serves as the main application bootstrap for the backend server.
 * Framework initialization, route registration, and middleware setup will be
 * implemented upon framework selection and dependency approval.
 */

export interface ServerConfig {
  port: number;
  environment: string;
  corsOrigin: string;
}

export const serverConfig: ServerConfig = {
  port: Number(process.env.PORT) || 5000,
  environment: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
};

/**
 * Bootstrap the server application.
 */
export async function bootstrap(): Promise<void> {
  console.log(`[Backend] Initializing Academic Peer-Help Platform API...`);
  console.log(`[Backend] Environment: ${serverConfig.environment}`);
  console.log(`[Backend] Target Port: ${serverConfig.port}`);
}

// Invoke bootstrap when running as main entry point
if (process.env.NODE_ENV !== 'test') {
  bootstrap().catch((error: unknown) => {
    console.error('[Backend] Bootstrap failed:', error);
    process.exit(1);
  });
}
