const db = require('../../../config/config')
const user = db.user;

// API for logout user
const user_log_out = async(req, res) => {
  try {
   
    const findUser = await user.findOne({
      where : {
        id : 1
      }
    })
    if(!findUser) {
      return res.status(404).json({
        status : false,
        message : "User not found"
      })
    }else{
      findUser.refreshToken = null;
      findUser.is_verify = 0;
      await findUser.save()
      return res.status(200).json({
        status : true,
        message : "User logout successfully"
      })
    }
  } catch (error) {
    return res.status(500).json({
      status : false,
      message : error.message
    })
  }
}

module.exports = {
  user_log_out
}
