// import {io} from 'socket.io-client';
// import {SOCKET_URL} from '../config';

// let socket;

// export function connectDeviceSocket(device_uuid, onStatus) {
//   if (socket) socket.disconnect();
//   socket = io(SOCKET_URL, {
//     transports: ['websocket'],
//     reconnection: true,
//     reconnectionAttempts: Infinity,
//     reconnectionDelay: 2000,
//   });
//   socket.on('connect', () => socket.emit('device:connect', {device_uuid}));
//   socket.on('device:status', onStatus || (() => {}));
//   return socket;
// }

// export function disconnectDeviceSocket() {
//   if (socket) {
//     socket.removeAllListeners();
//     socket.disconnect();
//     socket = null;
//   }
// }



// import { io } from 'socket.io-client';
// import { SOCKET_URL } from '../config';

// let socket;
// let currentDeviceUuid;

// export function connectDeviceSocket(device_uuid, onStatus) {
//   if (socket && currentDeviceUuid === device_uuid) {
//     socket.off('device:status');
//     socket.on('device:status', onStatus || (() => {}));

//     if (socket.connected) {
//       socket.emit('device:connect', { device_uuid });
//     }

//     return socket;
//   }

//   if (socket) {
//     socket.removeAllListeners();
//     socket.disconnect();
//   }

//   currentDeviceUuid = device_uuid;

//   socket = io(SOCKET_URL, {
//     transports: ['websocket'],
//     reconnection: true,
//     reconnectionAttempts: Infinity,
//     reconnectionDelay: 2000,
//   });

//   socket.on('connect', () => {
//     socket.emit('device:connect', { device_uuid });
//   });

//   socket.on('device:status', onStatus || (() => {}));

//   return socket;
// }

// export function disconnectDeviceSocket() {
//   if (socket) {
//     socket.removeAllListeners();
//     socket.disconnect();
//     socket = null;
//     currentDeviceUuid = null;
//   }
// }






import { io } from "socket.io-client";
import { SOCKET_URL } from "../config";

let socket;
let currentDeviceUuid;
let heartbeatTimer = null;

export function connectDeviceSocket(device_uuid, onStatus) {
  if (!device_uuid) return null;

  // Existing connection
  if (socket && currentDeviceUuid === device_uuid) {
    socket.off("device:status");

    if (onStatus) {
      socket.on("device:status", onStatus);
    }

    if (socket.connected) {
      socket.emit("device:connect", { device_uuid });
    }

    return socket;
  }

  // Disconnect previous device
  disconnectDeviceSocket();

  currentDeviceUuid = device_uuid;

  socket = io(SOCKET_URL, {
    autoConnect: true,
    transports: ["websocket"],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 2000,
    reconnectionDelayMax: 10000,
  });

  // Socket connected
  socket.on("connect", () => {
    console.log("TV Socket Connected:", socket.id);

    socket.emit("device:connect", {
      device_uuid,
    });
  });

  // Device status
  if (onStatus) {
    socket.on("device:status", onStatus);
  }

  // Heartbeat starts only after device is paired
  socket.on("device:status", (data) => {
    if (data.connected && data.approval_status === "paired") {
      startHeartbeat();

      console.log("TV Online:", device_uuid);
    } else {
      stopHeartbeat();

      console.log("TV Not Paired");
    }
  });

  return socket;
}

// Start heartbeat
function startHeartbeat() {
  stopHeartbeat();

  heartbeatTimer = setInterval(() => {
    if (socket?.connected) {
      socket.emit("device:heartbeat");

      console.log("TV Heartbeat Sent");
    }
  }, 20000);
}

// Stop heartbeat
function stopHeartbeat() {
  if (heartbeatTimer) {
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
}

// Disconnect device
export function disconnectDeviceSocket() {
  stopHeartbeat();

  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();

    socket = null;
    currentDeviceUuid = null;
  }
}

export function getDeviceSocket() {
  return socket;
}
