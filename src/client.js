import net from 'net';
const client = new net.Socket();
client.setEncoding('utf8');

//conectando ao servidor
client.connect('8123', 'localhost', function() {
    console.log("conectado ao servidor");
    client.write("Quem precisa de um navegador para se comunicar?");
});

//ao receber dados, reenvia-los ao servidor
process.stdin.on('data', function(data) {
    client.write(data);
});

//ao receber os dados do servidor, exibi-los no terminal
client.on('data', function(data) {
    console.log(data);
});

// quando o servidor fechar a conexao
client.on('close', function () {
    console.log("conexao fechada");
});

//quando ocorrer um erro
client.on('error', function (err) {
    console.error("Erro no cliente: ", err);
});