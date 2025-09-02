import {createServer, request} from 'node:http'
const server = createServer((request, response ) => {
        response.write('hello word') 
        console.log('oie')

        return response.end()

})
server.listen(3000)