// pages/api/config.js
import { dbConnect } from '../../lib/db';
import { Config } from '../../lib/models';

export default async function handler(req, res) {
  await dbConnect();
  if (req.method === 'GET') {
    let config = await Config.findOne({});
    if (!config) {
      config = new Config(); // default
      await config.save();
    }
    res.json(config);
  } else if (req.method === 'POST') {
    const { step2, step3 } = req.body;
    let config = await Config.findOne({});
    if (!config) config = new Config();
    if (step2) config.step2 = step2;
    if (step3) config.step3 = step3;
    await config.save();
    res.json({ success: true, config });
  } else {
    res.status(405).end();
  }
}
