const appliances = [];

const KWH_RATE = parseFloat(process.env.KWH_RATE) || 0.15;

exports.getAppliances = (req, res) => {
  res.json(appliances);
};

exports.addAppliance = (req, res) => {
  const { name, voltage, current, hours } = req.body;
  const power = voltage * current; // Watts
  const energy = (power * hours) / 1000; // kWh
  const cost = energy * KWH_RATE;

  const appliance = { name, voltage, current, hours, power, energy, cost };
  appliances.push(appliance);

  res.json(appliance);
};
