const API_KEY = `key`;

const checkApiKey = (req, res, next) => {
    const key = req.headers[`api-key`];
    if(!key || key !==API_KEY){
        return res.status(403).json({
            message: `Не має доступу`
        });
    }
    next()
};

module.exports = checkApiKey;