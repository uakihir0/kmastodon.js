(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kmastodon-core.js', './kotlin-kotlin-stdlib.js', './ktor-ktor-client-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kmastodon-core.js'), require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-client-core.js'));
  else {
    if (typeof globalThis['kmastodon-core'] === 'undefined') {
      throw new Error("Error loading module 'work.socialhub.kmastodon:all'. Its dependency 'kmastodon-core' was not found. Please, check whether 'kmastodon-core' is loaded prior to 'work.socialhub.kmastodon:all'.");
    }
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'work.socialhub.kmastodon:all'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'work.socialhub.kmastodon:all'.");
    }
    if (typeof globalThis['ktor-ktor-client-core'] === 'undefined') {
      throw new Error("Error loading module 'work.socialhub.kmastodon:all'. Its dependency 'ktor-ktor-client-core' was not found. Please, check whether 'ktor-ktor-client-core' is loaded prior to 'work.socialhub.kmastodon:all'.");
    }
    globalThis['work.socialhub.kmastodon:all'] = factory(typeof globalThis['work.socialhub.kmastodon:all'] === 'undefined' ? {} : globalThis['work.socialhub.kmastodon:all'], globalThis['kmastodon-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-client-core']);
  }
}(function (_, kotlin_work_socialhub_kmastodon_core, kotlin_kotlin, kotlin_io_ktor_ktor_client_core) {
  'use strict';
  //region block: imports
  var MastodonFactory$instance = kotlin_work_socialhub_kmastodon_core.$_$.b;
  var protoOf = kotlin_kotlin.$_$.sb;
  var VOID = kotlin_kotlin.$_$.c;
  var Service$MASTODON$getInstance = kotlin_work_socialhub_kmastodon_core.$_$.a;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var defineProp = kotlin_kotlin.$_$.ma;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(KmastodonFactory, 'KmastodonFactory');
  //endregion
  var KmastodonFactory$instance;
  function KmastodonFactory$getInstance() {
    return KmastodonFactory$instance;
  }
  function KmastodonFactory() {
  }
  protoOf(KmastodonFactory).r4x = function (uri, userAccessToken, service) {
    return MastodonFactory$instance.instance(uri, userAccessToken, service);
  };
  protoOf(KmastodonFactory).instance = function (uri, userAccessToken, service, $super) {
    userAccessToken = userAccessToken === VOID ? '' : userAccessToken;
    service = service === VOID ? Service$MASTODON$getInstance() : service;
    return $super === VOID ? this.r4x(uri, userAccessToken, service) : $super.r4x.call(this, uri, userAccessToken, service);
  };
  //region block: init
  KmastodonFactory$instance = new KmastodonFactory();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var work = _.work || (_.work = {});
    var socialhub = work.socialhub || (work.socialhub = {});
    var kmastodon = socialhub.kmastodon || (socialhub.kmastodon = {});
    defineProp(kmastodon, 'KmastodonFactory', KmastodonFactory$getInstance, VOID, true);
  }
  $jsExportAll$(_);
  kotlin_kotlin.$jsExportAll$(_);
  kotlin_io_ktor_ktor_client_core.$jsExportAll$(_);
  kotlin_work_socialhub_kmastodon_core.$jsExportAll$(_);
  //endregion
  return _;
}));

//# sourceMappingURL=kmastodon-all.js.map
