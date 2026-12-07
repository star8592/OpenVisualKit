import test from 'node:test';
import assert from 'node:assert/strict';
import {skyCatalog,sunVector,createSky} from '../src/sky.js';
test('unique catalog identifiers, pinned versions, license and source',()=>{assert.equal(new Set(skyCatalog.map(x=>x.id)).size,skyCatalog.length);for(const x of skyCatalog){assert.match(x.version,/^\d+\.\d+\.\d+$/);assert.equal(x.license,'MIT');assert.match(x.source,/^https:\/\/github\.com\//);}});
test('sun vector normalized, north and zenith',()=>{assert.ok(Math.abs(sunVector(12,155).length()-1)<1e-10);assert.ok(sunVector(0,0).distanceTo({x:0,y:0,z:1})<1e-10);assert.ok(Math.abs(sunVector(90,0).y-1)<1e-10);});
test('unsupported sky rejects',async()=>{await assert.rejects(createSky({id:'invalid'}),RangeError);});
