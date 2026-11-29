var app = require('http').createServer(response);
var fs = require('fs');
var path = require('path');
var io = require('socket.io')(app);


app.listen(3000);
console.log("App running...");

function response(req, res) {
 var urlPath = (req.url || '/').split('?')[0];
 var relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
 var file = path.resolve(__dirname, relPath);
 if (!file.startsWith(__dirname + path.sep)) {
     res.writeHead(403);
     return res.end('Forbidden');
 }

 fs.readFile(file, function (err, data) {
     if (err) {
          res.writeHead(404);
          return res.end('Failed to load file');
     }

     res.writeHead(200);
     res.end(data);
 });
}

io.on("connection", function(socket) {
    socket.on("send message", function(sent_msg, callback) {
        sent_msg = "[ " + getCurrentDate() + " ]: " + sent_msg;

        io.sockets.emit("update messages", sent_msg);
        callback();
    });
});

function getCurrentDate(){
	var currentDate = new Date();
	var day = (currentDate.getDate()<10 ? '0' : '') + currentDate.getDate();
	var month = ((currentDate.getMonth() + 1)<10 ? '0' : '') + (currentDate.getMonth() + 1);
	var year = currentDate.getFullYear();
	var hour = (currentDate.getHours()<10 ? '0' : '') + currentDate.getHours();
	var minute = (currentDate.getMinutes()<10 ? '0' : '') + currentDate.getMinutes();
	var second = (currentDate.getSeconds()<10 ? '0' : '') + currentDate.getSeconds();

	return year + "-" + month + "-" + day + " " + hour + ":" + minute + ":" + second;
}
