'use strict';
// Everything that differs per tool and is needed in more than one place.
const TOOL = {
  id: 'toxicology-cases',          // name of the repository; also the prefix for everything stored in the browser
  version: '1.1.0',      // the release gets the same number, with a v in front
  file: 'Toxicology-Cases.html',      // the finished program in dist/
  connect: [],  // addresses the tool gets data from; if empty, the browser blocks all internet once a file is open
};
if (typeof module !== 'undefined') module.exports = TOOL;
