/**
 * @brief Sends response to client in JSON format 
 * 
 * @param {*} resp response object
 * 
 * @param {*} data JSON string data
 * 
 * @param msg additional error message to include
 */
function sendResponse(resp, data, msg) {
    if (!data) {
        resp.json({message: `Data is null: ${msg}`});
        return;
    } else if (data.length > 0) {
        resp.json(data);
    } else {
        resp.json( {message: `No data to send: ${msg}`});
    }
}

module.exports = {
    sendResponse
};