import { cityPages } from './topicCities';
import { localPages } from './topicLocal';
import { localPagesB } from './topicLocalB';
import { localPagesC } from './topicLocalC';
import { depthByPath } from './topicDepth';
import { depthB } from './topicDepthB';
import { depthC } from './topicDepthC';
import { depthD } from './topicDepthD';
import { depthExtra } from './topicDepthExtra';
import { localDepth } from './topicLocalDepth';
import { localDepthB } from './topicLocalDepthB';
import { guidePages } from './topicGuides';
import { servicePages } from './topicServices';
import { lvpPage } from './batch1/lvp.js';
import { paverPage } from './batch1/pavers.js';
import { shutterPage } from './batch1/shutters.js';
import { tanklessPage } from './batch1/tankless.js';
import { waterHeaterPage } from './batch1/waterHeater.js';
import { tilePage } from './batch2/tile.js';
import { curblessPage } from './batch2/curbless.js';
import { windowsCostPage } from './batch2/windowsCost.js';
import { garageCostPage } from './batch2/garageCost.js';
import { foundationCostPage } from './batch2/foundationCost.js';
import { showerDoorPage } from './batch3/showerDoors.js';
import { countertopPage } from './batch3/countertops.js';
import { poolCostPage } from './batch3/poolCost.js';
import { inLawPage } from './batch3/inLaw.js';
import { generatorCostPage } from './batch3/generatorCost.js';
import { bathtubPage } from './batch4/bathtub.js';
import { drivewayCostPage } from './batch4/drivewayCost.js';
import { epoxyCostPage } from './batch4/epoxyCost.js';
import { acCostPage } from './batch4/acCost.js';
import { walkInTubCostPage } from './batch4/walkInTubCost.js';
import { cabinetPage } from './batch5/cabinets.js';
import { enclosurePage } from './batch6/enclosure.js';
import { paintingSarasotaPage } from './batch6/painting.js';
import { sliderPage } from './batch6/sliders.js';
import { wholeHomeTampaPage } from './batch6/wholeHome.js';
import { drywallTampaPage } from './batch6/drywall.js';
import { refacingSarasotaPage } from './batch7/refacingSarasota.js';
import { gcTampaPage } from './batch7/gcTampa.js';
import { concreteTampaPage } from './batch7/concreteTampa.js';
import { concreteSarasotaPage } from './batch7/concreteSarasota.js';
import { drywallBrandonPage } from './batch7/drywallBrandon.js';
import { stuccoBradentonPage } from './batch8/stuccoBradenton.js';
import { stuccoSarasotaPage } from './batch8/stuccoSarasota.js';
import { wholeHomeLwrPage } from './batch8/wholeHomeLwr.js';
import { wholeHomeClearwaterPage } from './batch8/wholeHomeClearwater.js';
import { doorsSarasotaPage } from './batch8/doorsSarasota.js';
import { floridaRoomPage } from './batch9/floridaRoom.js';
import { sewerPage } from './batch5/sewer.js';
import { sunroomCostPage } from './batch5/sunroom.js';
import { additionCostPage } from './batch5/addition.js';
import { tubShowerCostPage } from './batch5/tubShower.js';
import { poolCageCostPage } from './batch10/poolCage.js';
import { garageConversionCostPage } from './batch10/garageConversion.js';
import { addBathroomCostPage } from './batch10/addBathroom.js';
import { paverPatioCostPage } from './batch10/paverPatio.js';
import { walkInShowerCostPage } from './batch10/walkInShower.js';
import { cabinetRefacingCostPage } from './batch10/cabinetRefacing.js';
import { pergolaCostPage } from './batch10/pergola.js';
import { stuccoRepairCostPage } from './batch10/stuccoRepair.js';
import { aduCostPage } from './batch11/adu.js';
import { outdoorKitchenCostPage } from './batch11/outdoorKitchen.js';
import { poolResurfacingCostPage } from './batch11/poolResurfacing.js';
import { secondStoryCostPage } from './batch11/secondStory.js';
import { loadBearingWallPage } from './batch12/loadBearingWall.js';
import { safeHomeGrantPage } from './batch12/safeHomeGrant.js';
import { hurricaneProofPage } from './batch13/hurricaneProof.js';
import { bathroomPermitPage } from './batch14/bathroomPermit.js';
import { permitExemptionPage } from './batch14/permitExemption.js';
import { stuccoCracksPage } from './batch15/stuccoCracks.js';
import { sunroomsTampaPage } from './batch15/sunroomsTampa.js';
import { windMitigationPage } from './batch13/windMitigation.js';

const mergeDepth = (...maps) => {
    const out = {};
    for (const map of maps) {
        for (const [path, extra] of Object.entries(map)) {
            const prev = out[path];
            if (!prev) {
                out[path] = extra;
                continue;
            }
            out[path] = {
                sections: [...(prev.sections || []), ...(extra.sections || [])],
                faqs: [...(prev.faqs || []), ...(extra.faqs || [])],
            };
        }
    }
    return out;
};

const depth = mergeDepth(depthByPath, depthB, depthC, depthD, depthExtra, localDepth, localDepthB);

const withDepth = (page) => {
    const extra = depth[page.path];
    if (!extra) return page;
    return {
        ...page,
        sections: [...page.sections, ...(extra.sections || [])],
        faqs: [...page.faqs, ...(extra.faqs || [])],
    };
};

const pages = [...servicePages, lvpPage, tilePage, paverPage, shutterPage, curblessPage, showerDoorPage, countertopPage, inLawPage, bathtubPage, ...cityPages, ...guidePages, tanklessPage, waterHeaterPage, windowsCostPage, garageCostPage, foundationCostPage, poolCostPage, generatorCostPage, drivewayCostPage, epoxyCostPage, acCostPage, walkInTubCostPage, cabinetPage, enclosurePage, paintingSarasotaPage, sliderPage, wholeHomeTampaPage, drywallTampaPage, refacingSarasotaPage, gcTampaPage, concreteTampaPage, concreteSarasotaPage, drywallBrandonPage, stuccoBradentonPage, stuccoSarasotaPage, wholeHomeLwrPage, wholeHomeClearwaterPage, doorsSarasotaPage, floridaRoomPage, sewerPage, sunroomCostPage, additionCostPage, tubShowerCostPage, poolCageCostPage, garageConversionCostPage, addBathroomCostPage, paverPatioCostPage, walkInShowerCostPage, cabinetRefacingCostPage, pergolaCostPage, stuccoRepairCostPage, aduCostPage, outdoorKitchenCostPage, secondStoryCostPage, poolResurfacingCostPage, loadBearingWallPage, safeHomeGrantPage, windMitigationPage, hurricaneProofPage, bathroomPermitPage, permitExemptionPage, stuccoCracksPage, sunroomsTampaPage, ...localPages, ...localPagesB, ...localPagesC].map(withDepth);

const normalize = (pathname) => {
    const path = (pathname || '/').split('?')[0].split('#')[0];
    if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
    return path || '/';
};

const byPath = new Map(pages.map((page) => [page.path.replace(/\/$/, ''), page]));

export const topicPages = pages;

export const getTopicPage = (pathname) => byPath.get(normalize(pathname)) || null;
