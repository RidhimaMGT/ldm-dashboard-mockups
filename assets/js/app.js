/* global LDM_DATA, LDMCharts */

(function () {
  function setupTabs() {
    var buttons = Array.from(document.querySelectorAll(".tab-button"));
    var tabs = Array.from(document.querySelectorAll(".dashboard-tab"));
    if (!buttons.length) return;

    function activate(tabId, pushHash) {
      buttons.forEach(function (button) {
        button.classList.toggle("active", button.dataset.tab === tabId);
      });
      tabs.forEach(function (tab) {
        tab.classList.toggle("active", tab.id === tabId);
      });
      if (pushHash) {
        window.history.replaceState(null, "", "#" + tabId);
      }
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        activate(button.dataset.tab, true);
      });
    });

    window.addEventListener("hashchange", function () {
      var hashTab = window.location.hash ? window.location.hash.slice(1) : "";
      if (document.getElementById(hashTab)) {
        activate(hashTab, false);
      }
    });

    var initial = window.location.hash ? window.location.hash.slice(1) : buttons[0].dataset.tab;
    if (document.getElementById(initial)) {
      activate(initial, false);
    }
  }

  function render2026() {
    var d = LDM_DATA.dashboard2026;
    LDMCharts.renderKpis("kpi-2026-overview", d.overviewKpis);
    LDMCharts.renderKpis("kpi-ai-trends", d.aiTrendKpis);
    LDMCharts.renderKpis("kpi-school-board", d.schoolBoardKpis);
    LDMCharts.renderDotComparison("ai-maturity-chart", d.maturity);
    LDMCharts.renderLollipop("ai-usefulness-chart", d.aiUsefulness);
    LDMCharts.renderHorizontalBars("ai-impact-chart", d.aiImpact);
    LDMCharts.renderHorizontalBars("ai-actions-local-chart", d.aiActionsLocal);
    LDMCharts.renderHorizontalBars("ai-actions-school-chart", d.aiActionsSchool);
    LDMCharts.renderHorizontalBars("ai-barriers-chart", d.aiBarriers);
    LDMCharts.renderLollipop("ai-support-chart", d.aiSupport);
    LDMCharts.renderHorizontalBars("k12-challenges-chart", d.k12Challenges);
    LDMCharts.renderHorizontalBars("ai-potential-chart", d.aiPotential);
    LDMCharts.renderGroupedBars("student-policy-chart", d.studentPolicy);
    LDMCharts.renderDonut("parent-sentiment-chart", d.parentSentiment);
    LDMCharts.renderDonut("postsecondary-data-chart", d.postsecondaryData);
    LDMCharts.renderStackedLikert("ccl-support-chart", d.cclSupport, d.cclSupport.series);
    LDMCharts.renderLollipop("cte-access-chart", d.cteAccess);
    LDMCharts.renderHorizontalBars("cte-barriers-chart", d.cteBarriers);
    LDMCharts.renderDonut("mobility-rating-chart", d.mobilityRating);
    LDMCharts.renderLollipop("resource-improvement-chart", d.resourceImprovement);
    LDMCharts.renderHorizontalBars("mobility-barriers-local-chart", d.mobilityBarriersLocal);
    LDMCharts.renderHorizontalBars("mobility-barriers-school-chart", d.mobilityBarriersSchool);
  }

  function render2025() {
    var d = LDM_DATA.dashboard2025;
    LDMCharts.renderInlineKpi("kpi-longitudinal-awareness", d.awarenessKpi);
    LDMCharts.renderGroupedBars("heard-comparison-chart", d.heardComparison);
    LDMCharts.renderGroupedBars("used-comparison-chart", d.usedComparison);
    LDMCharts.renderSlope("heard-slope-chart", d.heardSlope);
    LDMCharts.renderSlope("used-slope-chart", d.usedSlope);
    LDMCharts.renderLikertComparison("barriers-likert-chart", d.barriersLikertComparison, d.likertSegments);
    LDMCharts.renderLikertComparison("poverty-likert-chart", d.povertyLikertComparison, d.likertSegments);
    LDMCharts.renderHorizontalBars("sources-2025-chart", d.sources2025);
    LDMCharts.renderHorizontalBars("foundations-2025-chart", d.foundations2025);
    LDMCharts.renderHorizontalBars("think-tanks-2025-chart", d.thinkTanks2025);
    LDMCharts.renderGroupedBars("networks-membership-chart", d.networkMembershipComparison);
    LDMCharts.renderStackedLikert("process-likert-chart", d.processLikert2025, d.likertSegments);
    LDMCharts.renderHorizontalBars("minority-focus-chart", d.minorityFocus2025);
    LDMCharts.renderGroupedBars("groups-facing-barriers-chart", d.groupsFacingBarriersComparison);
    LDMCharts.renderHorizontalBars("data-support-chart", d.dataSupport2025);
    LDMCharts.renderHorizontalBars("role-available-chart", d.roleAvailable2025);
    LDMCharts.renderGroupedBars("strategic-priorities-chart", d.strategicPriorities);
    LDMCharts.renderHeatmap("exploratory-heatmap-chart", d.exploratoryHeatmap);
    LDMCharts.renderDifferenceTable("exploratory-difference-chart", d.exploratoryDifference);
    LDMCharts.renderDonut("type-government-chart", d.typeGovernment2025);
    LDMCharts.renderTreemap("population-treemap-chart", d.populationTreemap2025);
    LDMCharts.renderDonut("urbanicity-chart", d.urbanicity2025);
    LDMCharts.renderHorizontalBars("trump-vote-chart", d.trumpVote2025);
    LDMCharts.renderHorizontalBars("community-poc-chart", d.communityPoc2025);
    LDMCharts.renderHorizontalBars("current-position-chart", d.currentPosition2025);
    LDMCharts.renderDonut("department-chart", d.department2025);
    LDMCharts.renderGroupedBars("tenure-respondent-chart", d.tenureComparison);
    LDMCharts.renderHorizontalBars("respondent-poc-chart", d.respondentPoc2025);
    LDMCharts.renderHorizontalBars("state-service-bars-chart", d.stateService2025);
    LDMCharts.renderHexTiles("state-hex-chart", d.stateHex2025);
    LDMCharts.renderHorizontalBars("serve-chart", d.serve2025);
    LDMCharts.renderHorizontalBars("role-chart", d.role2025);
    LDMCharts.renderHorizontalBars("role-nature-chart", d.roleNature2025);
    LDMCharts.renderGroupedBars("tenure-chart", d.tenureComparison);
    LDMCharts.renderHorizontalBars("census-region-chart", d.censusRegion2025);
    LDMCharts.renderHorizontalBars("community-size-chart", d.communitySize2025);
    LDMCharts.renderHorizontalBars("leader-service-chart", d.leaderService2025);
    LDMCharts.renderHorizontalBars("federal-funding-chart", d.federalFunding2025);
    LDMCharts.renderHorizontalBars("donations-chart", d.donations2025);
    LDMCharts.renderHorizontalBars("people-color-chart", d.peopleColor2025);
    LDMCharts.renderHorizontalBars("community-economics-chart", d.communityEconomics2025);
    LDMCharts.renderHorizontalBars("community-voting-chart", d.communityVoting2025);
    LDMCharts.renderHorizontalBars("race-ethnicity-chart", d.raceEthnicity2025);
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupTabs();
    if (document.body.dataset.dashboard === "dashboard-2026") {
      render2026();
    }
    if (document.body.dataset.dashboard === "dashboard-2025") {
      render2025();
    }
  });
}());
