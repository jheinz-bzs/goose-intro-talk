import {makeProject} from '@canvas-commons/core';

import title from './scenes/title?scene';
import what from './scenes/what?scene';
import wouter from './scenes/wouter?scene';
import pipeline from './scenes/pipeline?scene';
import memory from './scenes/memory?scene';
import heap from './scenes/heap?scene';
import safety from './scenes/safety?scene';
import bench from './scenes/bench?scene';
import web from './scenes/web?scene';
import gweb from './scenes/gweb?scene';
import gwebtemplates from './scenes/gwebtemplates?scene';
import gwebcomponents from './scenes/gwebcomponents?scene';
import gwebvsnext from './scenes/gwebvsnext?scene';
import next from './scenes/next?scene';
import cmsoverview from './scenes/cmsoverview?scene';
import cmsdrivers from './scenes/cmsdrivers?scene';
import cmskentico from './scenes/cmskentico?scene';
import cmscontent from './scenes/cmscontent?scene';
import cmseditor from './scenes/cmseditor?scene';
import cmssites from './scenes/cmssites?scene';
import cmslibs from './scenes/cmslibs?scene';
import cmssearchindexes from './scenes/cmssearchindexes?scene';
import cmssearchengine from './scenes/cmssearchengine?scene';
import cmssearchtuning from './scenes/cmssearchtuning?scene';
import cmssearchlucene from './scenes/cmssearchlucene?scene';
import cmssearchprofile from './scenes/cmssearchprofile?scene';
import cmsbench from './scenes/cmsbench?scene';
import cmstradeoff from './scenes/cmstradeoff?scene';
import cmshowbuilt from './scenes/cmshowbuilt?scene';
import cmsquickstart from './scenes/cmsquickstart?scene';
import cmsquestions from './scenes/cmsquestions?scene';

// The one place to list scenes; the editor and the presenter pages both read it.
export default makeProject({
  scenes: [title, what, wouter, pipeline, memory, heap, safety, bench, web, gweb, gwebtemplates, gwebcomponents, gwebvsnext, next, cmsoverview, cmsdrivers, cmskentico, cmscontent, cmseditor, cmssites, cmslibs, cmssearchindexes, cmssearchengine, cmssearchtuning, cmssearchlucene, cmssearchprofile, cmsbench, cmstradeoff, cmshowbuilt, cmsquickstart, cmsquestions],
});
