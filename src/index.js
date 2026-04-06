//servidor tcp

import net from 'net';
const PORT = 8123;;

const server = net.createServer(function(conn) {
    console.log("CLiente conectado");
    conn.on('data', function (data) {
        console.log(data + " recebido do cliente" + conn.remoteAddress + ":" + conn.remotePort);
        conn.write("recebido: " + data);
    });

    conn.on('close', function() {
        console.log("cliente deconectado");
    });
}).listen(PORT);

server.on('listening', function () {
    console.log("Servidor TCP rodando na porta " + PORT);
});

server.on('error', function (err) {
    if (err.code === 'EADDRINUSE') {
        console.warn("address in use, retrying...");
        setTimeout(function () {
            server.close();
            server.listen(PORT);
        }, 1000);
    } else {
        console.error("Erro no servidor: ", err);
    };
});
