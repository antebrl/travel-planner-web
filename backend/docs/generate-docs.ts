import swaggerJsdoc from 'swagger-jsdoc';
import * as fs from 'fs';
import * as yaml from 'js-yaml';
import * as path from 'path';
import { options } from '../src/swagger';

const specs = swaggerJsdoc(options);
const outputPath = path.join(__dirname, '../../docs/openapispec.yml');

fs.writeFileSync(outputPath, yaml.dump(specs), 'utf8');
console.log('✅ openapispec.yml was generated');