const mongoose = require("mongoose");
const bcrypt = require('bcrypt')

const Schema = mongoose.Schema;

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

UserSchema.statics.register = async function (name, email, password) {
  const userExist = await this.findOne({ email });

  if (userExist) {
    throw new Error("user already exist");
  }

  const salt = await bcrypt.genSalt();
  const hashValue = await bcrypt.hash(password, salt);

  const UserInfo = await this.create({
    name,
    email,
    password: hashValue,
  });

  return UserInfo
};

UserSchema.statics.login = async function (email,password) {
  const userExist = await this.findOne({ email });

  if (!userExist) {
    throw new Error("user not found");
  }

  const isMatch = await bcrypt.compare(password, userExist.password)

  if (!isMatch) {
    throw new Error("invalid password");
  }

  return userExist;
}

module.exports = mongoose.model("User", UserSchema);
