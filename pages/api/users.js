// pages/api/users.js
import { dbConnect } from '../../lib/db';
import { User } from '../../lib/models';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  await dbConnect();
  if (req.method === 'GET') {
    const users = await User.find({});
    res.json(users);
  } else if (req.method === 'POST') {
    const { email, password, aboutMe, address, birthdate, onboardingStep } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      // New user, hash password
      const hashed = await bcrypt.hash(password, 8);
      user = new User({ email, password: hashed, onboardingStep });
    }
    // Update values if provided
    if (aboutMe !== undefined) user.aboutMe = aboutMe;
    if (address !== undefined) user.address = address;
    if (birthdate !== undefined) user.birthdate = birthdate;
    if (onboardingStep !== undefined) user.onboardingStep = onboardingStep;
    await user.save();
    res.json({ success: true, user });
  } else {
    res.status(405).end();
  }
}
