// lib/tailwind.js

import { create } from "twrnc";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

// create the customized version...
const tw = create(require(`@/tailwind.config`)); // <- your path may differ

// ... and then this becomes the main function your app uses
export default tw;

