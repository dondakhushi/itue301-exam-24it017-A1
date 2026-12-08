import Hub from '../models/Hub.js';

const editableFields = ['name', 'city', 'address', 'isActive'];

export async function listHubs(_req, res) {
  const hubs = await Hub.find({ isActive: true }).sort({ city: 1, name: 1 });

  return res.status(200).json({
    success: true,
    data: { hubs },
  });
}

export async function updateHub(req, res) {
  const updates = Object.fromEntries(
    Object.entries(req.body ?? {}).filter(([field]) => editableFields.includes(field)),
  );

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      error: { message: 'Provide at least one editable hub field.' },
    });
  }

  const hub = await Hub.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!hub) {
    return res.status(404).json({
      success: false,
      error: { message: 'Hub not found.' },
    });
  }

  return res.status(200).json({
    success: true,
    data: { hub },
  });
}
