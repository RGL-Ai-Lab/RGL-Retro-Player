import test from "node:test";import assert from "node:assert/strict";import {preferences,nextIndex} from "../player/state.mjs";
test("defaults",()=>assert.deepEqual(preferences(null),{volume:.7,repeat:false}));
test("clamp",()=>assert.equal(preferences({volume:2}).volume,1));
test("invalid",()=>assert.equal(preferences({volume:NaN}).volume,.7));
test("repeat",()=>assert.equal(nextIndex(2,3,true),0));
test("end",()=>assert.equal(nextIndex(2,3,false),-1));
test("next",()=>assert.equal(nextIndex(1,3),2));
test("invalid queue",()=>assert.equal(nextIndex(-1,0),-1));
