const pool = require('../config/db');

exports.createCompany = async (profile) => {
  const {
    owner_id, company_name, address, city, state, country, postal_code,
    website, logo_url, banner_url, industry, founded_date, description, social_links
  } = profile;
  const result = await pool.query(
    `INSERT INTO company_profile (owner_id, company_name, address, city, state, country, postal_code, website, logo_url, banner_url, industry, founded_date, description, social_links)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING id`,
    [owner_id, company_name, address, city, state, country, postal_code, website, logo_url, banner_url, industry, founded_date, description, social_links]
  );
  return result.rows[0];
};

exports.getCompanyByOwner = async (owner_id) => {
  const result = await pool.query(
    `SELECT * FROM company_profile WHERE owner_id = $1`, [owner_id]
  );
  return result.rows[0];
};

exports.updateCompany = async (owner_id, profile) => {
  const {
    company_name, address, city, state, country, postal_code,
    website, logo_url, banner_url, industry, founded_date, description, social_links
  } = profile;
  await pool.query(
    `UPDATE company_profile SET
      company_name=$1, address=$2, city=$3, state=$4, country=$5, postal_code=$6,
      website=$7, logo_url=$8, banner_url=$9, industry=$10, founded_date=$11,
      description=$12, social_links=$13, updated_at=NOW()
    WHERE owner_id=$14`,
    [company_name, address, city, state, country, postal_code, website, logo_url, banner_url, industry, founded_date, description, social_links, owner_id]
  );
};