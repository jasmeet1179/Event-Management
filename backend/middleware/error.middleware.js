const notFound = (req,res)=>{
    res.status(404).json({message:"Route Not Found"});
}

const errorHandler = (err,req,res,next)=>{
    if(err.code === 11000){
        return res.status(409).json({message: "This record already exists"});
    }
    if(err.name === "ValidationError" || err.name === "Cast Error"){
        return res.status(400).json({message: err.message});
    }

    const status = err.status || 500;
    if(status === 500) console.error(err);
    res.status(status).json({message: status === 500 ? "Something went wrong":err.message});
};

module.exports = {notFound, errorHandler}