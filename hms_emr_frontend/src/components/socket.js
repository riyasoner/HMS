import { io } from "socket.io-client";

export const createSocket = () => {
  return io(import.meta.env.VITE_APP_API_BASE_URL, {
    transports: ["websocket"]
  });
};
