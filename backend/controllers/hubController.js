import Hub from '../models/Hub.js';
import cache from '../config/cache.js';

const editableFields = ['name', 'city', 'pincode', 'isOperational'];
const hubsCacheKey = 'hubs:all';

export async function listHubs(_req, res) {
  const cachedHubs = cache.get(hubsCacheKey);

  if (cachedHubs !== undefined) {
    res.set('X-Cache', 'HIT');
    return res.status(200).json({
      success: true,
      data: { hubs: cachedHubs },
    });
  }

  res.set('X-Cache', 'MISS');
  const hubs = await Hub.find().sort({ city: 1, name: 1 }).lean();
  cache.set(hubsCacheKey, hubs);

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

  cache.del(hubsCacheKey);

  return res.status(200).json({
    success: true,
    data: { hub },
  });
}
