import { Router } from 'express';
import { readFile } from 'node:fs/promises';

const router = Router();
// Une version du contenu par langue ; le français reste la langue par défaut.
const profileUrls = {
  fr: new URL('../../data/profile.json', import.meta.url),
  en: new URL('../../data/profile.en.json', import.meta.url),
};

router.get('/', async (req, res, next) => {
  try {
    const url = profileUrls[req.query.lang] ?? profileUrls.fr;
    const profile = JSON.parse(await readFile(url, 'utf8'));
    res.json(profile);
  } catch (err) {
    next(err);
  }
});

export default router;
