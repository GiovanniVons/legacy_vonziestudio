/**
 * GTM dataLayer utility for Vonzie Studio.
 * All analytics event pushing goes through here.
 */

export function pushEvent(eventName, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });
}

export function trackPageView(path, title) {
  pushEvent('virtual_pageview', {
    page_path: path,
    page_title: title,
    page_location: window.location.origin + path,
  });
}

export function trackFormSubmission(formName, params = {}) {
  pushEvent('form_submission', { form_name: formName, ...params });
}

export function trackAssessmentStep(stepNumber, totalSteps, stepLabel, isAds = false) {
  pushEvent('assessment_step', {
    step_number: stepNumber,
    total_steps: totalSteps,
    step_label: stepLabel,
    funnel_type: isAds ? 'ads' : 'organic',
  });
}

export function trackAssessmentComplete(tier, gapsCount, addonsCount, isAds = false) {
  pushEvent('assessment_complete', {
    recommended_tier: tier,
    gaps_identified: gapsCount,
    addons_selected: addonsCount,
    funnel_type: isAds ? 'ads' : 'organic',
  });
}

export function trackWebVital(name, delta, id) {
  pushEvent('web_vitals', {
    metric_name: name,
    metric_value: Math.round(name === 'CLS' ? delta * 1000 : delta),
    metric_id: id,
  });
}
