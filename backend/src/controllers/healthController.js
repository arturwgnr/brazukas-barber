import { getHealth } from '../services/healthService.js';

export function health(req, res) {
  res.json(getHealth());
}
