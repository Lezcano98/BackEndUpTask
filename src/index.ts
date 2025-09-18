import server from "./server"
import color from "colors"

const port = process.env.PORT || 5000;

server.listen(port, () => {
    console.log(color.bgCyan.bold(`REST API working in the port ${port}`));
});
