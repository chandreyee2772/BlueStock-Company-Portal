const companyModel = require('../models/companyModel');

exports.registerCompany = async (req, res) => {
  try {
    const profile = req.body;
    profile.owner_id = req.user.id;
    const company = await companyModel.createCompany(profile);
    res.json({ success: true, company });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCompanyProfile = async (req, res) => {
  try {
    const company = await companyModel.getCompanyByOwner(req.user.id);
    res.json({ success: true, company });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCompanyProfile = async (req, res) => {
  try {
    await companyModel.updateCompany(req.user.id, req.body);
    res.json({ success: true, message: 'Company profile updated.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};