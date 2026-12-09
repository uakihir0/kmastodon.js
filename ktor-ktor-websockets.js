(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './ktor-ktor-utils.js', './ktor-ktor-io.js', './kotlinx-io-kotlinx-io-core.js', './kotlinx-atomicfu.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./ktor-ktor-utils.js'), require('./ktor-ktor-io.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./kotlinx-atomicfu.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-websockets'.");
    }
    globalThis['ktor-ktor-websockets'] = factory(typeof globalThis['ktor-ktor-websockets'] === 'undefined' ? {} : globalThis['ktor-ktor-websockets'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['ktor-ktor-utils'], globalThis['ktor-ktor-io'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlinx-atomicfu']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_io_ktor_ktor_utils, kotlin_io_ktor_ktor_io, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_org_jetbrains_kotlinx_atomicfu) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.s5;
  var mapCapacity = kotlin_kotlin.$_$.e7;
  var coerceAtLeast = kotlin_kotlin.$_$.bc;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.h3;
  var protoOf = kotlin_kotlin.$_$.sb;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var enumEntries = kotlin_kotlin.$_$.a9;
  var objectCreate = kotlin_kotlin.$_$.rb;
  var Enum = kotlin_kotlin.$_$.gf;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var VOID = kotlin_kotlin.$_$.c;
  var toString = kotlin_kotlin.$_$.wb;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var getStringHashCode = kotlin_kotlin.$_$.ra;
  var substring = kotlin_kotlin.$_$.de;
  var charCodeAt = kotlin_kotlin.$_$.ga;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.m;
  var isHighSurrogate = kotlin_kotlin.$_$.jd;
  var isLowSurrogate = kotlin_kotlin.$_$.kd;
  var initMetadataForInterface = kotlin_kotlin.$_$.xa;
  var Long = kotlin_kotlin.$_$.lf;
  var isInterface = kotlin_kotlin.$_$.ib;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var CoroutineStart$UNDISPATCHED$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e;
  var compare = kotlin_kotlin.$_$.i9;
  var ChannelResult = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.q;
  var ChannelResult$__get_isSuccess__impl__hfis29 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.b;
  var CoroutineImpl = kotlin_kotlin.$_$.y8;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var THROW_CCE = kotlin_kotlin.$_$.qf;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.g8;
  var initMetadataForLambda = kotlin_kotlin.$_$.ya;
  var constructCallableReference = kotlin_kotlin.$_$.la;
  var get_isTraceEnabled = kotlin_io_ktor_ktor_utils.$_$.l;
  var BytePacketBuilder = kotlin_io_ktor_ktor_io.$_$.u;
  var writeFully = kotlin_io_ktor_ktor_io.$_$.d1;
  var build = kotlin_io_ktor_ktor_io.$_$.w;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var cancelConsumed = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.w;
  var ClosedSendChannelException = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.u;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.q3;
  var ChannelIOException = kotlin_io_ktor_ktor_utils.$_$.f;
  var CancellationException = kotlin_kotlin.$_$.f8;
  var ClosedReceiveChannelException = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.t;
  var IOException$IOException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.c;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.va;
  var toString_0 = kotlin_kotlin.$_$.sg;
  var get_size = kotlin_io_ktor_ktor_io.$_$.a1;
  var fromInt = kotlin_kotlin.$_$.o9;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c1;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var Job$Key$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j;
  var CoroutineName = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.g1;
  var Channel$Factory$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.z2;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.j4;
  var joinToString = kotlin_kotlin.$_$.w6;
  var KtorSimpleLogger = kotlin_io_ktor_ktor_utils.$_$.k;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var readText = kotlin_io_ktor_ktor_io.$_$.y;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var Exception = kotlin_kotlin.$_$.if;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.x3;
  var captureStack = kotlin_kotlin.$_$.da;
  var defineProp = kotlin_kotlin.$_$.ma;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e1;
  var compareTo = kotlin_kotlin.$_$.ka;
  var Channel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r;
  var Charsets$getInstance = kotlin_io_ktor_ktor_io.$_$.b;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.c1;
  var decodeToString = kotlin_kotlin.$_$.ad;
  var getTimeMillis = kotlin_io_ktor_ktor_utils.$_$.i;
  var Random = kotlin_kotlin.$_$.zb;
  var withTimeoutOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.n;
  var toHexString = kotlin_kotlin.$_$.ie;
  var ClosedByteChannelException = kotlin_io_ktor_ktor_io.$_$.l1;
  var BufferOverflow$SUSPEND$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.d;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.d9;
  var BufferOverflow$DROP_OLDEST$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c;
  var ChannelResult$__get_isClosed__impl__kdsl42 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.a;
  var close$default = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.p;
  var cancel$default = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.o;
  var Channel_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s;
  var RuntimeException = kotlin_kotlin.$_$.pf;
  var RuntimeException$RuntimeException_init_$Init$ = kotlin_kotlin.$_$.r4;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.y2;
  var split = kotlin_kotlin.$_$.vd;
  var first = kotlin_kotlin.$_$.r6;
  var isCharSequence = kotlin_kotlin.$_$.eb;
  var trim = kotlin_kotlin.$_$.ue;
  var drop = kotlin_kotlin.$_$.j6;
  var writeText = kotlin_io_ktor_ktor_io.$_$.e1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.pg;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(CloseReason$Codes$Companion);
  initMetadataForClass(CloseReason$Codes, 'Codes', VOID, Enum);
  initMetadataForCompanion(CloseReason$Companion);
  initMetadataForClass(CloseReason, 'CloseReason');
  function send(frame, $completion) {
    return this.y32().l1r(frame, $completion);
  }
  initMetadataForInterface(WebSocketSession, 'WebSocketSession', VOID, VOID, [CoroutineScope], [1, 0]);
  initMetadataForInterface(DefaultWebSocketSession, 'DefaultWebSocketSession', VOID, VOID, [WebSocketSession], [1, 0]);
  initMetadataForCompanion(DefaultWebSocketSessionImpl$Companion);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DefaultWebSocketSessionImpl, 'DefaultWebSocketSessionImpl', VOID, VOID, [DefaultWebSocketSession, WebSocketSession], [1, 0, 2]);
  initMetadataForObject(NonDisposableHandle, 'NonDisposableHandle', VOID, VOID, [DisposableHandle]);
  initMetadataForClass(FrameTooBigException, 'FrameTooBigException', VOID, Exception, [CopyableThrowable]);
  initMetadataForCompanion(FrameType$Companion);
  initMetadataForClass(FrameType, 'FrameType', VOID, Enum);
  initMetadataForLambda(ponger$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(pinger$slambda$pinger$slambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(pinger$slambda$pinger$slambda$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(pinger$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCompanion(WebSocketChannelsConfig$Companion);
  initMetadataForClass(WebSocketChannelsConfig, 'WebSocketChannelsConfig', WebSocketChannelsConfig);
  initMetadataForCompanion(ChannelConfig$Companion);
  initMetadataForClass(ChannelConfig, 'ChannelConfig');
  initMetadataForClass(ChannelOverflow, 'ChannelOverflow', VOID, Enum);
  initMetadataForCompanion(BoundedChannel$Companion);
  initMetadataForClass(BoundedChannel, 'BoundedChannel', VOID, VOID, [Channel_0], [1, 0]);
  initMetadataForClass(ChannelOverflowException, 'ChannelOverflowException', VOID, RuntimeException);
  initMetadataForInterface(WebSocketExtension, 'WebSocketExtension');
  initMetadataForClass(WebSocketExtensionsConfig, 'WebSocketExtensionsConfig', WebSocketExtensionsConfig);
  initMetadataForClass(WebSocketExtensionHeader, 'WebSocketExtensionHeader');
  initMetadataForCoroutine($closeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(Frame, 'Frame');
  initMetadataForClass(Frame$Binary, 'Binary', VOID, Frame);
  initMetadataForClass(Frame$Text, 'Text', VOID, Frame);
  initMetadataForClass(Frame$Close, 'Close', Frame$Close$Close_init_$Create$_0, Frame);
  initMetadataForClass(Frame$Ping, 'Ping', VOID, Frame);
  initMetadataForClass(Frame$Pong, 'Pong', VOID, Frame);
  initMetadataForCompanion(Frame$Companion);
  //endregion
  var CloseReason$Codes$Companion$instance;
  function CloseReason$Codes$Companion$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$Companion$instance;
  }
  var CloseReason$Codes$static_init_state;
  function CloseReason$Codes$static_init() {
    var state = CloseReason$Codes$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CloseReason$Codes);
    }
    CloseReason$Codes$static_init_state = 0;
    try {
      CloseReason$Codes$NORMAL$instance = new CloseReason$Codes('NORMAL', 0, 1000);
      CloseReason$Codes$GOING_AWAY$instance = new CloseReason$Codes('GOING_AWAY', 1, 1001);
      CloseReason$Codes$PROTOCOL_ERROR$instance = new CloseReason$Codes('PROTOCOL_ERROR', 2, 1002);
      CloseReason$Codes$CANNOT_ACCEPT$instance = new CloseReason$Codes('CANNOT_ACCEPT', 3, 1003);
      CloseReason$Codes$CLOSED_ABNORMALLY$instance = new CloseReason$Codes('CLOSED_ABNORMALLY', 4, 1006);
      CloseReason$Codes$NOT_CONSISTENT$instance = new CloseReason$Codes('NOT_CONSISTENT', 5, 1007);
      CloseReason$Codes$VIOLATED_POLICY$instance = new CloseReason$Codes('VIOLATED_POLICY', 6, 1008);
      CloseReason$Codes$TOO_BIG$instance = new CloseReason$Codes('TOO_BIG', 7, 1009);
      CloseReason$Codes$NO_EXTENSION$instance = new CloseReason$Codes('NO_EXTENSION', 8, 1010);
      CloseReason$Codes$INTERNAL_ERROR$instance = new CloseReason$Codes('INTERNAL_ERROR', 9, 1011);
      CloseReason$Codes$SERVICE_RESTART$instance = new CloseReason$Codes('SERVICE_RESTART', 10, 1012);
      CloseReason$Codes$TRY_AGAIN_LATER$instance = new CloseReason$Codes('TRY_AGAIN_LATER', 11, 1013);
      if (CloseReason$Codes$Companion$instance == null)
        new CloseReason$Codes$Companion();
    } catch ($p) {
      var reason = $p;
      CloseReason$Codes$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var CloseReason$Codes$NORMAL$instance;
  var CloseReason$Codes$GOING_AWAY$instance;
  var CloseReason$Codes$PROTOCOL_ERROR$instance;
  var CloseReason$Codes$CANNOT_ACCEPT$instance;
  var CloseReason$Codes$CLOSED_ABNORMALLY$instance;
  var CloseReason$Codes$NOT_CONSISTENT$instance;
  var CloseReason$Codes$VIOLATED_POLICY$instance;
  var CloseReason$Codes$TOO_BIG$instance;
  var CloseReason$Codes$NO_EXTENSION$instance;
  var CloseReason$Codes$INTERNAL_ERROR$instance;
  var CloseReason$Codes$SERVICE_RESTART$instance;
  var CloseReason$Codes$TRY_AGAIN_LATER$instance;
  function CloseReason$Codes$Companion() {
    CloseReason$Codes$Companion$instance = this;
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = get_entries();
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp$ret$2 = element.c32_1;
      destination.z2(tmp$ret$2, element);
    }
    this.d32_1 = destination;
    this.e32_1 = CloseReason$Codes$INTERNAL_ERROR$getInstance();
  }
  protoOf(CloseReason$Codes$Companion).f32 = function (code) {
    return this.d32_1.s2(code);
  };
  function CloseReason$Codes$values() {
    CloseReason$Codes$static_init();
    return [CloseReason$Codes$NORMAL$getInstance(), CloseReason$Codes$GOING_AWAY$getInstance(), CloseReason$Codes$PROTOCOL_ERROR$getInstance(), CloseReason$Codes$CANNOT_ACCEPT$getInstance(), CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), CloseReason$Codes$NOT_CONSISTENT$getInstance(), CloseReason$Codes$VIOLATED_POLICY$getInstance(), CloseReason$Codes$TOO_BIG$getInstance(), CloseReason$Codes$NO_EXTENSION$getInstance(), CloseReason$Codes$INTERNAL_ERROR$getInstance(), CloseReason$Codes$SERVICE_RESTART$getInstance(), CloseReason$Codes$TRY_AGAIN_LATER$getInstance()];
  }
  function get_entries() {
    CloseReason$Codes$static_init();
    if (CloseReason$Codes$ENTRIES == null)
      CloseReason$Codes$ENTRIES = enumEntries(CloseReason$Codes$values());
    return CloseReason$Codes$ENTRIES;
  }
  function CloseReason$Codes$NORMAL$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$NORMAL$instance;
  }
  function CloseReason$Codes$GOING_AWAY$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$GOING_AWAY$instance;
  }
  function CloseReason$Codes$PROTOCOL_ERROR$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$PROTOCOL_ERROR$instance;
  }
  function CloseReason$Codes$CANNOT_ACCEPT$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$CANNOT_ACCEPT$instance;
  }
  function CloseReason$Codes$CLOSED_ABNORMALLY$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$CLOSED_ABNORMALLY$instance;
  }
  function CloseReason$Codes$NOT_CONSISTENT$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$NOT_CONSISTENT$instance;
  }
  function CloseReason$Codes$VIOLATED_POLICY$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$VIOLATED_POLICY$instance;
  }
  function CloseReason$Codes$TOO_BIG$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$TOO_BIG$instance;
  }
  function CloseReason$Codes$NO_EXTENSION$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$NO_EXTENSION$instance;
  }
  function CloseReason$Codes$INTERNAL_ERROR$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$INTERNAL_ERROR$instance;
  }
  function CloseReason$Codes$SERVICE_RESTART$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$SERVICE_RESTART$instance;
  }
  function CloseReason$Codes$TRY_AGAIN_LATER$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$TRY_AGAIN_LATER$instance;
  }
  var CloseReason$Codes$ENTRIES;
  var CloseReason$Companion$instance;
  function CloseReason$CloseReason_init_$Init$(code, message, $this) {
    CloseReason.call($this, code.c32_1, message);
    return $this;
  }
  function CloseReason$CloseReason_init_$Create$(code, message) {
    return CloseReason$CloseReason_init_$Init$(code, message, objectCreate(protoOf(CloseReason)));
  }
  function CloseReason$Codes(name, ordinal, code) {
    Enum.call(this, name, ordinal);
    this.c32_1 = code;
  }
  function CloseReason$Companion() {
  }
  function CloseReason(code, message) {
    this.g32_1 = code;
    this.h32_1 = message;
    var size = utf8Size(this.h32_1);
    // Inline function 'kotlin.require' call
    if (!(size <= 123)) {
      var message_0 = 'Close reason message is too long: ' + size + ' bytes, but must not exceed ' + '123 bytes when UTF-8-encoded';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  protoOf(CloseReason).i32 = function () {
    return CloseReason$Codes$Companion$getInstance().f32(this.g32_1);
  };
  protoOf(CloseReason).toString = function () {
    var tmp0_elvis_lhs = this.i32();
    return 'CloseReason(reason=' + toString(tmp0_elvis_lhs == null ? this.g32_1 : tmp0_elvis_lhs) + ', message=' + this.h32_1 + ')';
  };
  protoOf(CloseReason).hashCode = function () {
    var result = this.g32_1;
    result = imul(result, 31) + getStringHashCode(this.h32_1) | 0;
    return result;
  };
  protoOf(CloseReason).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CloseReason))
      return false;
    if (!(this.g32_1 === other.g32_1))
      return false;
    if (!(this.h32_1 === other.h32_1))
      return false;
    return true;
  };
  function utf8Size(_this__u8e3s4) {
    var size = 0;
    var index = 0;
    while (index < _this__u8e3s4.length) {
      var bytes = utf8ByteCountAt(_this__u8e3s4, index);
      size = size + bytes | 0;
      index = index + (bytes === 4 ? 2 : 1) | 0;
    }
    return size;
  }
  function utf8Truncate(_this__u8e3s4, maxSize) {
    var size = 0;
    var index = 0;
    $l$loop: while (index < _this__u8e3s4.length) {
      var bytes = utf8ByteCountAt(_this__u8e3s4, index);
      if ((size + bytes | 0) > maxSize)
        break $l$loop;
      size = size + bytes | 0;
      index = index + (bytes === 4 ? 2 : 1) | 0;
    }
    return index === _this__u8e3s4.length ? _this__u8e3s4 : substring(_this__u8e3s4, 0, index);
  }
  function utf8ByteCountAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(_this__u8e3s4, index);
    var code = Char$toInt_impl_972ymf(this_0);
    return code < 128 ? 1 : code < 2048 ? 2 : isHighSurrogate(charCodeAt(_this__u8e3s4, index)) && (index + 1 | 0) < _this__u8e3s4.length && isLowSurrogate(charCodeAt(_this__u8e3s4, index + 1 | 0)) ? 4 : 3;
  }
  function validateSize(_this__u8e3s4) {
    // Inline function 'kotlin.require' call
    if (!(!_this__u8e3s4.o32_1.l32_1 || _this__u8e3s4.p32_1.length <= 125)) {
      var message = 'Control frames must not exceed 125 bytes per RFC 6455, ' + ('but ' + _this__u8e3s4.o32_1.toString() + ' frame has ' + _this__u8e3s4.p32_1.length + ' bytes');
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  function get_LOGGER() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return LOGGER;
  }
  var LOGGER;
  function get_IncomingProcessorCoroutineName() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return IncomingProcessorCoroutineName;
  }
  var IncomingProcessorCoroutineName;
  function get_OutgoingProcessorCoroutineName() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return OutgoingProcessorCoroutineName;
  }
  var OutgoingProcessorCoroutineName;
  function get_NORMAL_CLOSE() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return NORMAL_CLOSE;
  }
  var NORMAL_CLOSE;
  var OUTGOING_CHANNEL_CONFIG;
  function DefaultWebSocketSession() {
  }
  function DefaultWebSocketSession_0(session, pingIntervalMillis, timeoutMillis, channelsConfig) {
    pingIntervalMillis = pingIntervalMillis === VOID ? new Long(0, 0) : pingIntervalMillis;
    timeoutMillis = timeoutMillis === VOID ? new Long(15000, 0) : timeoutMillis;
    channelsConfig = channelsConfig === VOID ? WebSocketChannelsConfig$Companion$getInstance().a33_1 : channelsConfig;
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    // Inline function 'kotlin.require' call
    if (!!isInterface(session, DefaultWebSocketSession)) {
      var message = 'Cannot wrap other DefaultWebSocketSession';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return new DefaultWebSocketSessionImpl(session, pingIntervalMillis, timeoutMillis, channelsConfig.b33_1, channelsConfig.c33_1);
  }
  var DefaultWebSocketSessionImpl$Companion$instance;
  function DefaultWebSocketSessionImpl$Companion$getInstance() {
    DefaultWebSocketSessionImpl$static_init();
    return DefaultWebSocketSessionImpl$Companion$instance;
  }
  var DefaultWebSocketSessionImpl$static_init_state;
  function DefaultWebSocketSessionImpl$static_init() {
    var state = DefaultWebSocketSessionImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DefaultWebSocketSessionImpl);
    }
    DefaultWebSocketSessionImpl$static_init_state = 0;
    try {
      if (DefaultWebSocketSessionImpl$Companion$instance == null)
        new DefaultWebSocketSessionImpl$Companion();
    } catch ($p) {
      var reason = $p;
      DefaultWebSocketSessionImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DefaultWebSocketSessionImpl$runIncomingProcessor($this, ponger) {
    var tmp = get_IncomingProcessorCoroutineName().lh(Dispatchers$getInstance().d1l_1);
    return launch($this, tmp, VOID, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda_0($this, ponger, null));
  }
  function DefaultWebSocketSessionImpl$runOutgoingProcessor($this) {
    var tmp = get_OutgoingProcessorCoroutineName().lh(Dispatchers$getInstance().d1l_1);
    var tmp_0 = CoroutineStart$UNDISPATCHED$getInstance();
    return launch($this, tmp, tmp_0, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda_0($this, null));
  }
  function DefaultWebSocketSessionImpl$outgoingProcessorLoop($this, $completion) {
    return (new DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$($this, $completion)).y8();
  }
  function DefaultWebSocketSessionImpl$sendCloseSequence($this, reason, exception, $completion) {
    exception = exception === VOID ? null : exception;
    return (new DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$($this, reason, exception, $completion)).y8();
  }
  function DefaultWebSocketSessionImpl$tryClose($this) {
    return $this.h34_1.atomicfu$compareAndSet(false, true);
  }
  function DefaultWebSocketSessionImpl$runOrCancelPinger($this) {
    var interval = $this.k34_1;
    var tmp;
    if ($this.h34_1.kotlinx$atomicfu$value) {
      tmp = null;
    } else if (compare(interval, new Long(0, 0)) > 0) {
      var tmp_0 = $this.a34_1.y32();
      var tmp_1 = $this.l34_1;
      tmp = pinger($this, tmp_0, interval, tmp_1, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda_0($this, null));
    } else {
      tmp = null;
    }
    var newPinger = tmp;
    var tmp0_safe_receiver = $this.b34_1.atomicfu$getAndSet(newPinger);
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver.s1r();
    var tmp2_safe_receiver = newPinger == null ? null : new ChannelResult(newPinger.m1r(DefaultWebSocketSessionImpl$Companion$getInstance().n34_1));
    if (tmp2_safe_receiver == null)
      null;
    else
      ChannelResult$__get_isSuccess__impl__hfis29(tmp2_safe_receiver.w1p_1);
    if ($this.h34_1.kotlinx$atomicfu$value && !(newPinger == null)) {
      DefaultWebSocketSessionImpl$runOrCancelPinger($this);
    }
  }
  function DefaultWebSocketSessionImpl$checkMaxFrameSize($this, packet, frame, $completion) {
    return (new DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$($this, packet, frame, $completion)).y8();
  }
  function DefaultWebSocketSessionImpl$processIncomingExtensions($this, frame) {
    // Inline function 'kotlin.collections.fold' call
    var accumulator = frame;
    var _iterator__ex2g4s = $this.a35().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var current = accumulator;
      accumulator = element.b35(current);
    }
    return accumulator;
  }
  function DefaultWebSocketSessionImpl$processOutgoingExtensions($this, frame) {
    // Inline function 'kotlin.collections.fold' call
    var accumulator = frame;
    var _iterator__ex2g4s = $this.a35().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var current = accumulator;
      accumulator = element.c35(current);
    }
    return accumulator;
  }
  function DefaultWebSocketSessionImpl$Companion() {
    DefaultWebSocketSessionImpl$Companion$instance = this;
    this.n34_1 = new Frame$Pong(new Int8Array(0), NonDisposableHandle$instance);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda($incomingJob, $outgoingJob, this$0, resultContinuation) {
    this.l35_1 = $incomingJob;
    this.m35_1 = $outgoingJob;
    this.n35_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = this.l35_1.t1b(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q8_1 = 2;
            suspendResult = this.m35_1.t1b(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.n35_1.d34_1.x1b();
            return Unit$instance;
          case 3:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 3) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).p26 = function ($this$launch, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda(this.l35_1, this.m35_1, this.n35_1, completion);
    i.o35_1 = $this$launch;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda_0($incomingJob, $outgoingJob, this$0, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda($incomingJob, $outgoingJob, this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda(this$0, $ponger, resultContinuation) {
    this.x35_1 = this$0;
    this.y35_1 = $ponger;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 39;
            this.j36_1 = null;
            this.c36_1 = null;
            this.b36_1 = false;
            this.d36_1 = Unit$instance;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.q8_1 = 2;
            continue $sm;
          case 2:
            this.r8_1 = 33;
            this.r8_1 = 32;
            this.n36_1 = this.x35_1.a34_1.x32();
            this.q8_1 = 3;
            continue $sm;
          case 3:
            this.g36_1 = this.n36_1;
            this.f36_1 = null;
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.q8_1 = 5;
            continue $sm;
          case 5:
            this.q8_1 = 6;
            continue $sm;
          case 6:
            this.r8_1 = 29;
            this.r8_1 = 28;
            this.m36_1 = this.g36_1.t();
            this.q8_1 = 7;
            continue $sm;
          case 7:
            this.q8_1 = 8;
            suspendResult = this.m36_1.o1p(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            if (!suspendResult) {
              this.q8_1 = 26;
              continue $sm;
            }

            var e = this.m36_1.v();
            this.l36_1 = e;
            this.q8_1 = 9;
            continue $sm;
          case 9:
            this.k36_1 = this.l36_1;
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.m2f('WebSocketSession(' + toString(this.z35_1) + ') receiving frame ' + this.k36_1.toString());
            }

            var tmp0_subject = this.k36_1;
            if (tmp0_subject instanceof Frame$Close) {
              if (!this.x35_1.y32().q1p()) {
                this.q8_1 = 18;
                var tmp_0 = this.x35_1.y32();
                var tmp1_elvis_lhs = readReason(this.k36_1);
                suspendResult = tmp_0.l1r(Frame$Close$Close_init_$Create$(tmp1_elvis_lhs == null ? get_NORMAL_CLOSE() : tmp1_elvis_lhs), this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.q8_1 = 19;
                continue $sm;
              }
            } else {
              if (tmp0_subject instanceof Frame$Pong) {
                var tmp2_safe_receiver = this.x35_1.b34_1.kotlinx$atomicfu$value;
                if (tmp2_safe_receiver == null) {
                  this.i36_1 = null;
                  this.q8_1 = 17;
                  continue $sm;
                } else {
                  this.q8_1 = 16;
                  suspendResult = tmp2_safe_receiver.l1r(this.k36_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                }
              } else {
                if (tmp0_subject instanceof Frame$Ping) {
                  this.q8_1 = 15;
                  suspendResult = this.y35_1.l1r(this.k36_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.q8_1 = 10;
                  suspendResult = DefaultWebSocketSessionImpl$checkMaxFrameSize(this.x35_1, this.c36_1, this.k36_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                }
              }
            }

          case 10:
            if (!this.k36_1.n32_1) {
              if (this.j36_1 == null) {
                this.j36_1 = this.k36_1;
              }
              if (this.c36_1 == null) {
                this.c36_1 = BytePacketBuilder();
              }
              writeFully(this.c36_1, this.k36_1.p32_1);
              this.q8_1 = 21;
              continue $sm;
            } else {
              this.q8_1 = 11;
              continue $sm;
            }

          case 11:
            if (this.j36_1 == null) {
              this.q8_1 = 14;
              suspendResult = this.x35_1.f34_1.l1r(DefaultWebSocketSessionImpl$processIncomingExtensions(this.x35_1, this.k36_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 12;
              continue $sm;
            }

          case 12:
            writeFully(ensureNotNull(this.c36_1), this.k36_1.p32_1);
            var defragmented = Frame$Companion$getInstance().p36(true, this.j36_1.o32_1, readByteArray(build(this.c36_1)), this.j36_1.r32_1, this.j36_1.s32_1, this.j36_1.t32_1);
            this.j36_1 = null;
            this.q8_1 = 13;
            suspendResult = this.x35_1.f34_1.l1r(DefaultWebSocketSessionImpl$processIncomingExtensions(this.x35_1, defragmented), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 13:
            this.h36_1 = Unit$instance;
            this.q8_1 = 20;
            continue $sm;
          case 14:
            this.q8_1 = 21;
            continue $sm;
          case 15:
            this.h36_1 = Unit$instance;
            this.q8_1 = 20;
            continue $sm;
          case 16:
            this.i36_1 = Unit$instance;
            this.q8_1 = 17;
            continue $sm;
          case 17:
            this.h36_1 = this.i36_1;
            this.q8_1 = 20;
            continue $sm;
          case 18:
            this.q8_1 = 19;
            continue $sm;
          case 19:
            this.b36_1 = true;
            this.q8_1 = 22;
            continue $sm;
          case 20:
            if (false) {
              this.q8_1 = 9;
              continue $sm;
            }

            this.q8_1 = 21;
            continue $sm;
          case 21:
            this.q8_1 = 7;
            continue $sm;
          case 22:
            this.r8_1 = 32;
            cancelConsumed(this.g36_1, this.f36_1);
            this.r8_1 = 39;
            this.q8_1 = 23;
            continue $sm;
          case 23:
            this.r8_1 = 39;
            this.y35_1.s1r();
            var tmp0_safe_receiver = this.c36_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              tmp0_safe_receiver.g4();
            }

            this.x35_1.f34_1.s1r();
            if (!this.b36_1) {
              this.q8_1 = 24;
              suspendResult = close(this.x35_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), 'Connection was closed without close frame'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 25;
              continue $sm;
            }

          case 24:
            this.q8_1 = 25;
            continue $sm;
          case 25:
            return Unit$instance;
          case 26:
            this.q8_1 = 27;
            continue $sm;
          case 27:
            this.r8_1 = 32;
            cancelConsumed(this.g36_1, this.f36_1);
            this.q8_1 = 31;
            continue $sm;
          case 28:
            this.r8_1 = 29;
            if (this.t8_1 instanceof Error) {
              var e_0 = this.t8_1;
              this.f36_1 = e_0;
              throw e_0;
            } else {
              throw this.t8_1;
            }

          case 29:
            this.r8_1 = 32;
            var t = this.t8_1;
            cancelConsumed(this.g36_1, this.f36_1);
            throw t;
          case 30:
            this.r8_1 = 32;
            cancelConsumed(this.g36_1, this.f36_1);
            if (false) {
              this.q8_1 = 3;
              continue $sm;
            }

            this.q8_1 = 31;
            continue $sm;
          case 31:
            this.d36_1 = Unit$instance;
            this.r8_1 = 39;
            this.q8_1 = 36;
            continue $sm;
          case 32:
            this.r8_1 = 33;
            if (this.t8_1 instanceof ClosedSendChannelException) {
              var _unused_var__etf5q3 = this.t8_1;
              this.d36_1 = Unit$instance;
              this.r8_1 = 39;
              this.q8_1 = 36;
              continue $sm;
            } else {
              if (this.t8_1 instanceof Error) {
                var cause = this.t8_1;
                this.y35_1.s1r();
                this.d36_1 = this.x35_1.f34_1.q1r(cause);
                this.r8_1 = 39;
                this.q8_1 = 36;
                continue $sm;
              } else {
                throw this.t8_1;
              }
            }

          case 33:
            this.r8_1 = 39;
            this.e36_1 = this.t8_1;
            this.y35_1.s1r();
            var tmp0_safe_receiver_0 = this.c36_1;
            if (tmp0_safe_receiver_0 == null)
              null;
            else {
              tmp0_safe_receiver_0.g4();
            }

            this.x35_1.f34_1.s1r();
            if (!this.b36_1) {
              this.q8_1 = 34;
              suspendResult = close(this.x35_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), 'Connection was closed without close frame'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 35;
              continue $sm;
            }

          case 34:
            this.q8_1 = 35;
            continue $sm;
          case 35:
            throw this.e36_1;
          case 36:
            this.a36_1 = this.d36_1;
            this.r8_1 = 39;
            this.y35_1.s1r();
            var tmp0_safe_receiver_1 = this.c36_1;
            if (tmp0_safe_receiver_1 == null)
              null;
            else {
              tmp0_safe_receiver_1.g4();
            }

            this.x35_1.f34_1.s1r();
            if (!this.b36_1) {
              this.q8_1 = 37;
              suspendResult = close(this.x35_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), 'Connection was closed without close frame'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 38;
              continue $sm;
            }

          case 37:
            this.q8_1 = 38;
            continue $sm;
          case 38:
            return Unit$instance;
          case 39:
            throw this.t8_1;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.r8_1 === 39) {
          throw e_1;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).p26 = function ($this$launch, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda(this.x35_1, this.y35_1, completion);
    i.z35_1 = $this$launch;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda_0(this$0, $ponger, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda(this$0, $ponger, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda(this$0, resultContinuation) {
    this.y36_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 13;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.q8_1 = 2;
            continue $sm;
          case 2:
            this.r8_1 = 9;
            this.r8_1 = 4;
            this.q8_1 = 3;
            suspendResult = DefaultWebSocketSessionImpl$outgoingProcessorLoop(this.y36_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.r8_1 = 13;
            this.q8_1 = 11;
            continue $sm;
          case 4:
            this.r8_1 = 9;
            if (this.t8_1 instanceof ClosedSendChannelException) {
              var _unused_var__etf5q3 = this.t8_1;
              this.r8_1 = 13;
              this.q8_1 = 11;
              continue $sm;
            } else {
              if (this.t8_1 instanceof ClosedReceiveChannelException) {
                var _unused_var__etf5q3_0 = this.t8_1;
                this.r8_1 = 13;
                this.q8_1 = 11;
                continue $sm;
              } else {
                if (this.t8_1 instanceof CancellationException) {
                  var _unused_var__etf5q3_1 = this.t8_1;
                  this.q8_1 = 5;
                  suspendResult = DefaultWebSocketSessionImpl$sendCloseSequence(this.y36_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), ''), VOID, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (this.t8_1 instanceof ChannelIOException) {
                    var _unused_var__etf5q3_2 = this.t8_1;
                    this.r8_1 = 13;
                    this.q8_1 = 11;
                    continue $sm;
                  } else {
                    if (this.t8_1 instanceof Error) {
                      var cause = this.t8_1;
                      this.y36_1.g34_1.w1b(CancellationException$CancellationException_init_$Create$('Failed to send frame', cause));
                      this.q8_1 = 6;
                      suspendResult = closeExceptionally(this.y36_1.a34_1, cause, this);
                      if (suspendResult === get_COROUTINE_SUSPENDED()) {
                        return suspendResult;
                      }
                      continue $sm;
                    } else {
                      throw this.t8_1;
                    }
                  }
                }
              }
            }

          case 5:
            this.r8_1 = 13;
            this.q8_1 = 11;
            continue $sm;
          case 6:
            this.r8_1 = 13;
            this.q8_1 = 7;
            continue $sm;
          case 7:
            this.r8_1 = 13;
            this.y36_1.g34_1.u1r();
            this.q8_1 = 8;
            suspendResult = close(this.y36_1.a34_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            return Unit$instance;
          case 9:
            this.r8_1 = 13;
            this.a37_1 = this.t8_1;
            this.y36_1.g34_1.u1r();
            this.q8_1 = 10;
            suspendResult = close(this.y36_1.a34_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            throw this.a37_1;
          case 11:
            this.r8_1 = 13;
            this.y36_1.g34_1.u1r();
            this.q8_1 = 12;
            suspendResult = close(this.y36_1.a34_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 12:
            return Unit$instance;
          case 13:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 13) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).p26 = function ($this$launch, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda(this.y36_1, completion);
    i.z36_1 = $this$launch;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda_0(this$0, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda(this$0, resultContinuation) {
    this.j37_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).l37 = function (it, $completion) {
    return this.m37(it, $completion).y8();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l37(tmp instanceof CloseReason ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = DefaultWebSocketSessionImpl$sendCloseSequence(this.j37_1, this.k37_1, IOException$IOException_init_$Create$('Ping timeout'), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 2) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).m37 = function (it, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda(this.j37_1, completion);
    i.k37_1 = it;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda_0(this$0, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda(this$0, resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.l37(it, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l33_1 = _this__u8e3s4;
  }
  protoOf(DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 7;
            this.n33_1 = this.l33_1.g34_1.t();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.q8_1 = 2;
            suspendResult = this.n33_1.o1p(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            if (!suspendResult) {
              this.q8_1 = 6;
              continue $sm;
            }

            var frame = this.n33_1.v();
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.m2f('Sending ' + frame.toString() + ' from session ' + toString(this.l33_1));
            }

            if (frame instanceof Frame$Close) {
              this.q8_1 = 3;
              suspendResult = DefaultWebSocketSessionImpl$sendCloseSequence(this.l33_1, readReason(frame), VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              var tmp_0;
              if (frame instanceof Frame$Text) {
                tmp_0 = true;
              } else {
                tmp_0 = frame instanceof Frame$Binary;
              }
              if (tmp_0) {
                this.m33_1 = DefaultWebSocketSessionImpl$processOutgoingExtensions(this.l33_1, frame);
                this.q8_1 = 4;
                continue $sm;
              } else {
                this.m33_1 = frame;
                this.q8_1 = 4;
                continue $sm;
              }
            }

          case 3:
            this.q8_1 = 6;
            continue $sm;
          case 4:
            var processedFrame = this.m33_1;
            this.q8_1 = 5;
            suspendResult = this.l33_1.a34_1.y32().l1r(processedFrame, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.q8_1 = 1;
            continue $sm;
          case 6:
            return Unit$instance;
          case 7:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 7) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  function DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$(_this__u8e3s4, reason, exception, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w33_1 = _this__u8e3s4;
    this.x33_1 = reason;
    this.y33_1 = exception;
  }
  protoOf(DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            if (!DefaultWebSocketSessionImpl$tryClose(this.w33_1))
              return Unit$instance;
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.m2f('Sending Close Sequence for session ' + toString(this.w33_1) + ' with reason ' + toString_0(this.x33_1) + ' and exception ' + toString_0(this.y33_1));
            }

            this.w33_1.d34_1.f1h();
            var tmp0_elvis_lhs = this.x33_1;
            this.z33_1 = tmp0_elvis_lhs == null ? CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), '') : tmp0_elvis_lhs;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 5;
            DefaultWebSocketSessionImpl$runOrCancelPinger(this.w33_1);
            if (!(this.z33_1.g32_1 === CloseReason$Codes$CLOSED_ABNORMALLY$getInstance().c32_1)) {
              this.q8_1 = 2;
              suspendResult = this.w33_1.a34_1.y32().l1r(Frame$Close$Close_init_$Create$(this.z33_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 3;
              continue $sm;
            }

          case 2:
            this.q8_1 = 3;
            continue $sm;
          case 3:
            this.r8_1 = 6;
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.r8_1 = 6;
            this.w33_1.c34_1.d1h(this.z33_1);
            if (!(this.y33_1 == null)) {
              this.w33_1.g34_1.q1r(this.y33_1);
              this.w33_1.f34_1.q1r(this.y33_1);
            }

            return Unit$instance;
          case 5:
            this.r8_1 = 6;
            var t = this.t8_1;
            this.w33_1.c34_1.d1h(this.z33_1);
            if (!(this.y33_1 == null)) {
              this.w33_1.g34_1.q1r(this.y33_1);
              this.w33_1.f34_1.q1r(this.y33_1);
            }

            throw t;
          case 6:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 6) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  function DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$(_this__u8e3s4, packet, frame, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w34_1 = _this__u8e3s4;
    this.x34_1 = packet;
    this.y34_1 = frame;
  }
  protoOf(DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            var tmp_0 = this.y34_1.p32_1.length;
            var tmp0_safe_receiver = this.x34_1;
            var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : get_size(tmp0_safe_receiver);
            this.z34_1 = tmp_0 + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
            if (compare(fromInt(this.z34_1), this.w34_1.w32()) > 0) {
              var tmp2_safe_receiver = this.x34_1;
              if (tmp2_safe_receiver == null)
                null;
              else {
                tmp2_safe_receiver.g4();
              }
              this.q8_1 = 2;
              suspendResult = close(this.w34_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$TOO_BIG$getInstance(), 'Frame is too big: ' + this.z34_1 + '. Max size is ' + this.w34_1.w32().toString()), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 1;
              continue $sm;
            }

          case 1:
            return Unit$instance;
          case 2:
            throw new FrameTooBigException(fromInt(this.z34_1));
          case 3:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 3) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  function DefaultWebSocketSessionImpl(raw, pingIntervalMillis, timeoutMillis, incomingFramesConfig, outgoingFramesConfig) {
    DefaultWebSocketSessionImpl$Companion$getInstance();
    DefaultWebSocketSessionImpl$static_init();
    this.a34_1 = raw;
    this.b34_1 = atomic$ref$1(null);
    this.c34_1 = CompletableDeferred();
    this.d34_1 = Job();
    this.e34_1 = this.a34_1.n1a().jh(Job$Key$instance).lh(this.d34_1).lh(new CoroutineName('ws-default'));
    this.f34_1 = from(Channel$Factory$getInstance(), incomingFramesConfig);
    this.g34_1 = from(Channel$Factory$getInstance(), outgoingFramesConfig);
    this.h34_1 = atomic$boolean$1(false);
    // Inline function 'kotlin.collections.mutableListOf' call
    this.i34_1 = ArrayList$ArrayList_init_$Create$();
    this.j34_1 = atomic$boolean$1(false);
    this.k34_1 = pingIntervalMillis;
    this.l34_1 = timeoutMillis;
    this.m34_1 = this.c34_1;
  }
  protoOf(DefaultWebSocketSessionImpl).n1a = function () {
    return this.e34_1;
  };
  protoOf(DefaultWebSocketSessionImpl).x32 = function () {
    return this.f34_1;
  };
  protoOf(DefaultWebSocketSessionImpl).y32 = function () {
    return this.g34_1;
  };
  protoOf(DefaultWebSocketSessionImpl).a35 = function () {
    return this.i34_1;
  };
  protoOf(DefaultWebSocketSessionImpl).v32 = function (value) {
    this.a34_1.v32(value);
  };
  protoOf(DefaultWebSocketSessionImpl).w32 = function () {
    return this.a34_1.w32();
  };
  protoOf(DefaultWebSocketSessionImpl).u32 = function (negotiatedExtensions) {
    if (!this.j34_1.atomicfu$compareAndSet(false, true)) {
      // Inline function 'kotlin.error' call
      var message = 'WebSocket session ' + toString(this) + ' is already started.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$2 = 'Starting default WebSocketSession(' + toString(this) + ') ' + ('with negotiated extensions: ' + joinToString(negotiatedExtensions));
      this_0.m2f(tmp$ret$2);
    }
    this.i34_1.i1(negotiatedExtensions);
    DefaultWebSocketSessionImpl$runOrCancelPinger(this);
    var incomingJob = DefaultWebSocketSessionImpl$runIncomingProcessor(this, ponger(this, this.y32()));
    var outgoingJob = DefaultWebSocketSessionImpl$runOutgoingProcessor(this);
    launch(this, VOID, VOID, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda_0(incomingJob, outgoingJob, this, null));
  };
  protoOf(DefaultWebSocketSessionImpl).m1x = function ($completion) {
    return this.a34_1.m1x($completion);
  };
  var properties_initialized_DefaultWebSocketSession_kt_6cjlhc;
  function _init_properties_DefaultWebSocketSession_kt__469s0y() {
    var state = properties_initialized_DefaultWebSocketSession_kt_6cjlhc;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultWebSocketSession_kt_6cjlhc = 0;
    try {
      LOGGER = KtorSimpleLogger('io.ktor.websocket.WebSocket');
      IncomingProcessorCoroutineName = new CoroutineName('ws-incoming-processor');
      OutgoingProcessorCoroutineName = new CoroutineName('ws-outgoing-processor');
      NORMAL_CLOSE = CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), 'OK');
      var tmp0_safe_receiver = get_OUTGOING_CHANNEL_CAPACITY();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = new ChannelConfig(tmp0_safe_receiver, ChannelOverflow$SUSPEND$getInstance());
      }
      OUTGOING_CHANNEL_CONFIG = tmp;
    } catch ($p) {
      var reason = $p;
      properties_initialized_DefaultWebSocketSession_kt_6cjlhc = 2;
      staticInitializationFailure(reason);
    }
  }
  function readReason(_this__u8e3s4) {
    if (_this__u8e3s4.p32_1.length < 2) {
      return null;
    }
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    writeFully(builder, _this__u8e3s4.p32_1);
    var packet = builder;
    var code = packet.p17();
    var message = readText(packet);
    return new CloseReason(code, message);
  }
  var NonDisposableHandle$instance;
  function NonDisposableHandle() {
  }
  protoOf(NonDisposableHandle).y1d = function () {
    return Unit$instance;
  };
  protoOf(NonDisposableHandle).toString = function () {
    return 'NonDisposableHandle';
  };
  protoOf(NonDisposableHandle).hashCode = function () {
    return 207988788;
  };
  protoOf(NonDisposableHandle).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof NonDisposableHandle))
      return false;
    return true;
  };
  function FrameTooBigException(frameSize, cause) {
    cause = cause === VOID ? null : cause;
    Exception$Exception_init_$Init$(cause, this);
    captureStack(this, FrameTooBigException);
    this.n37_1 = frameSize;
    delete this.message;
  }
  protoOf(FrameTooBigException).e = function () {
    var sizeSuffix = compare(this.n37_1, new Long(0, 0)) >= 0 ? ': ' + this.n37_1.toString() : '';
    return 'Frame is too big' + sizeSuffix;
  };
  protoOf(FrameTooBigException).o1h = function () {
    return new FrameTooBigException(this.n37_1, this);
  };
  var FrameType$Companion$instance;
  var FrameType$static_init_state;
  function FrameType$static_init() {
    var state = FrameType$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(FrameType);
    }
    FrameType$static_init_state = 0;
    try {
      FrameType$TEXT$instance = new FrameType('TEXT', 0, false, 1);
      FrameType$BINARY$instance = new FrameType('BINARY', 1, false, 2);
      FrameType$CLOSE$instance = new FrameType('CLOSE', 2, true, 8);
      FrameType$PING$instance = new FrameType('PING', 3, true, 9);
      FrameType$PONG$instance = new FrameType('PONG', 4, true, 10);
      if (FrameType$Companion$instance == null)
        new FrameType$Companion();
    } catch ($p) {
      var reason = $p;
      FrameType$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var FrameType$TEXT$instance;
  var FrameType$BINARY$instance;
  var FrameType$CLOSE$instance;
  var FrameType$PING$instance;
  var FrameType$PONG$instance;
  function FrameType$Companion() {
    FrameType$Companion$instance = this;
    var tmp0 = get_entries_0();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = tmp0.t();
      if (!iterator.u()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var maxElem = iterator.v();
      if (!iterator.u()) {
        tmp$ret$0 = maxElem;
        break $l$block_0;
      }
      var maxValue = maxElem.m32_1;
      do {
        var e = iterator.v();
        var v = e.m32_1;
        if (compareTo(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.u());
      tmp$ret$0 = maxElem;
    }
    this.o37_1 = ensureNotNull(tmp$ret$0).m32_1;
    var tmp = 0;
    var tmp_0 = this.o37_1 + 1 | 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var tmp0_0 = get_entries_0();
      var tmp$ret$5;
      $l$block_2: {
        // Inline function 'kotlin.collections.singleOrNull' call
        var single = null;
        var found = false;
        var _iterator__ex2g4s = tmp0_0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element.m32_1 === tmp_2) {
            if (found) {
              tmp$ret$5 = null;
              break $l$block_2;
            }
            single = element;
            found = true;
          }
        }
        if (!found) {
          tmp$ret$5 = null;
          break $l$block_2;
        }
        tmp$ret$5 = single;
      }
      tmp_1[tmp_2] = tmp$ret$5;
      tmp = tmp + 1 | 0;
    }
    this.p37_1 = tmp_1;
  }
  function FrameType$values() {
    FrameType$static_init();
    return [FrameType$TEXT$getInstance(), FrameType$BINARY$getInstance(), FrameType$CLOSE$getInstance(), FrameType$PING$getInstance(), FrameType$PONG$getInstance()];
  }
  function get_entries_0() {
    FrameType$static_init();
    if (FrameType$ENTRIES == null)
      FrameType$ENTRIES = enumEntries(FrameType$values());
    return FrameType$ENTRIES;
  }
  function FrameType$TEXT$getInstance() {
    FrameType$static_init();
    return FrameType$TEXT$instance;
  }
  function FrameType$BINARY$getInstance() {
    FrameType$static_init();
    return FrameType$BINARY$instance;
  }
  function FrameType$CLOSE$getInstance() {
    FrameType$static_init();
    return FrameType$CLOSE$instance;
  }
  function FrameType$PING$getInstance() {
    FrameType$static_init();
    return FrameType$PING$instance;
  }
  function FrameType$PONG$getInstance() {
    FrameType$static_init();
    return FrameType$PONG$instance;
  }
  var FrameType$ENTRIES;
  function FrameType(name, ordinal, controlFrame, opcode) {
    Enum.call(this, name, ordinal);
    this.l32_1 = controlFrame;
    this.m32_1 = opcode;
  }
  function get_PongerCoroutineName() {
    _init_properties_PingPong_kt__9aqxey();
    return PongerCoroutineName;
  }
  var PongerCoroutineName;
  function get_PingerCoroutineName() {
    _init_properties_PingPong_kt__9aqxey();
    return PingerCoroutineName;
  }
  var PingerCoroutineName;
  function ponger(_this__u8e3s4, outgoing) {
    _init_properties_PingPong_kt__9aqxey();
    var channel = Channel(5);
    var tmp = get_PongerCoroutineName();
    launch(_this__u8e3s4, tmp, VOID, ponger$slambda_0(channel, outgoing, null));
    return channel;
  }
  function pinger(_this__u8e3s4, outgoing, periodMillis, timeoutMillis, onTimeout) {
    _init_properties_PingPong_kt__9aqxey();
    var actorJob = Job();
    var channel = Channel(2147483647);
    var tmp = actorJob.lh(get_PingerCoroutineName());
    launch(_this__u8e3s4, tmp, VOID, pinger$slambda_0(periodMillis, timeoutMillis, onTimeout, channel, outgoing, null));
    ensureNotNull(_this__u8e3s4.n1a().d9(Job$Key$instance)).p1b(pinger$lambda(actorJob));
    return channel;
  }
  function ponger$slambda($channel, $outgoing, resultContinuation) {
    this.y37_1 = $channel;
    this.z37_1 = $outgoing;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ponger$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(ponger$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ponger$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 14;
            this.r8_1 = 13;
            this.e38_1 = this.y37_1;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.c38_1 = this.e38_1;
            this.b38_1 = null;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            this.q8_1 = 3;
            continue $sm;
          case 3:
            this.r8_1 = 10;
            this.r8_1 = 9;
            this.d38_1 = this.c38_1.t();
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.q8_1 = 5;
            suspendResult = this.d38_1.o1p(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (!suspendResult) {
              this.q8_1 = 7;
              continue $sm;
            }

            var e = this.d38_1.v();
            get_LOGGER().m2f('Received ping message, sending pong message');
            this.q8_1 = 6;
            suspendResult = this.z37_1.l1r(new Frame$Pong(e.p32_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            this.q8_1 = 4;
            continue $sm;
          case 7:
            this.q8_1 = 8;
            continue $sm;
          case 8:
            this.r8_1 = 13;
            cancelConsumed(this.c38_1, this.b38_1);
            this.q8_1 = 12;
            continue $sm;
          case 9:
            this.r8_1 = 10;
            if (this.t8_1 instanceof Error) {
              var e_0 = this.t8_1;
              this.b38_1 = e_0;
              throw e_0;
            } else {
              throw this.t8_1;
            }

          case 10:
            this.r8_1 = 13;
            var t = this.t8_1;
            cancelConsumed(this.c38_1, this.b38_1);
            throw t;
          case 11:
            this.r8_1 = 13;
            cancelConsumed(this.c38_1, this.b38_1);
            if (false) {
              this.q8_1 = 1;
              continue $sm;
            }

            this.q8_1 = 12;
            continue $sm;
          case 12:
            this.r8_1 = 14;
            this.q8_1 = 15;
            continue $sm;
          case 13:
            this.r8_1 = 14;
            if (this.t8_1 instanceof ClosedSendChannelException) {
              var _unused_var__etf5q3 = this.t8_1;
              this.q8_1 = 15;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 14:
            throw this.t8_1;
          case 15:
            this.r8_1 = 14;
            return Unit$instance;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.r8_1 === 14) {
          throw e_1;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(ponger$slambda).p26 = function ($this$launch, completion) {
    var i = new ponger$slambda(this.y37_1, this.z37_1, completion);
    i.a38_1 = $this$launch;
    return i;
  };
  function ponger$slambda_0($channel, $outgoing, resultContinuation) {
    var i = new ponger$slambda($channel, $outgoing, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function pinger$slambda$pinger$slambda$slambda($channel, resultContinuation) {
    this.n38_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(pinger$slambda$pinger$slambda$slambda).o26 = function ($this$withTimeoutOrNull, $completion) {
    return this.p26($this$withTimeoutOrNull, $completion).y8();
  };
  protoOf(pinger$slambda$pinger$slambda$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(pinger$slambda$pinger$slambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.q8_1 = 4;
              continue $sm;
            }

            this.q8_1 = 2;
            suspendResult = this.n38_1.o1r(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.q8_1 = 1;
            continue $sm;
          case 3:
            throw this.t8_1;
          case 4:
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 3) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(pinger$slambda$pinger$slambda$slambda).p26 = function ($this$withTimeoutOrNull, completion) {
    var i = new pinger$slambda$pinger$slambda$slambda(this.n38_1, completion);
    i.o38_1 = $this$withTimeoutOrNull;
    return i;
  };
  function pinger$slambda$pinger$slambda$slambda_0($channel, resultContinuation) {
    var i = new pinger$slambda$pinger$slambda$slambda($channel, resultContinuation);
    return constructCallableReference(function ($this$withTimeoutOrNull, $completion) {
      return i.o26($this$withTimeoutOrNull, $completion);
    }, 1);
  }
  function pinger$slambda$pinger$slambda$slambda_1($outgoing, $pingMessage, $channel, resultContinuation) {
    this.x38_1 = $outgoing;
    this.y38_1 = $pingMessage;
    this.z38_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(pinger$slambda$pinger$slambda$slambda_1).o26 = function ($this$withTimeoutOrNull, $completion) {
    return this.p26($this$withTimeoutOrNull, $completion).y8();
  };
  protoOf(pinger$slambda$pinger$slambda$slambda_1).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(pinger$slambda$pinger$slambda$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            get_LOGGER().m2f('WebSocket Pinger: sending ping frame');
            this.q8_1 = 1;
            suspendResult = this.x38_1.l1r(new Frame$Ping(toByteArray(this.y38_1, Charsets$getInstance().o27_1)), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.q8_1 = 5;
              continue $sm;
            }

            this.q8_1 = 3;
            suspendResult = this.z38_1.o1r(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.b39_1 = suspendResult;
            if (decodeToString(this.b39_1.p32_1, 0, 0 + this.b39_1.p32_1.length | 0) === this.y38_1) {
              var this_0 = get_LOGGER();
              if (get_isTraceEnabled(this_0)) {
                this_0.m2f('WebSocket Pinger: received valid pong frame ' + this.b39_1.toString());
              }
              this.q8_1 = 5;
              continue $sm;
            } else {
              this.q8_1 = 4;
              continue $sm;
            }

          case 4:
            var this_1 = get_LOGGER();
            if (get_isTraceEnabled(this_1)) {
              this_1.m2f('WebSocket Pinger: received invalid pong frame ' + this.b39_1.toString() + ', continue waiting');
            }

            this.q8_1 = 2;
            continue $sm;
          case 5:
            return Unit$instance;
          case 6:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 6) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(pinger$slambda$pinger$slambda$slambda_1).p26 = function ($this$withTimeoutOrNull, completion) {
    var i = new pinger$slambda$pinger$slambda$slambda_1(this.x38_1, this.y38_1, this.z38_1, completion);
    i.a39_1 = $this$withTimeoutOrNull;
    return i;
  };
  function pinger$slambda$pinger$slambda$slambda_2($outgoing, $pingMessage, $channel, resultContinuation) {
    var i = new pinger$slambda$pinger$slambda$slambda_1($outgoing, $pingMessage, $channel, resultContinuation);
    return constructCallableReference(function ($this$withTimeoutOrNull, $completion) {
      return i.o26($this$withTimeoutOrNull, $completion);
    }, 1);
  }
  function pinger$slambda($periodMillis, $timeoutMillis, $onTimeout, $channel, $outgoing, resultContinuation) {
    this.k39_1 = $periodMillis;
    this.l39_1 = $timeoutMillis;
    this.m39_1 = $onTimeout;
    this.n39_1 = $channel;
    this.o39_1 = $outgoing;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(pinger$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(pinger$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(pinger$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 8;
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.m2f('Starting WebSocket pinger coroutine with period ' + this.k39_1.toString() + ' ms and timeout ' + this.l39_1.toString() + ' ms');
            }

            this.r39_1 = Random(getTimeMillis());
            this.q39_1 = new Int8Array(32);
            this.r8_1 = 7;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.q8_1 = 6;
              continue $sm;
            }

            this.q8_1 = 2;
            suspendResult = withTimeoutOrNull(this.k39_1, pinger$slambda$pinger$slambda$slambda_0(this.n39_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.r39_1.aj(this.q39_1);
            var pingMessage = '[ping ' + toHexString(this.q39_1) + ' ping]';
            this.q8_1 = 3;
            suspendResult = withTimeoutOrNull(this.l39_1, pinger$slambda$pinger$slambda$slambda_2(this.o39_1, pingMessage, this.n39_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var rc = suspendResult;
            if (rc == null) {
              get_LOGGER().m2f('WebSocket pinger has timed out');
              this.q8_1 = 5;
              suspendResult = this.m39_1(CloseReason$CloseReason_init_$Create$(CloseReason$Codes$INTERNAL_ERROR$getInstance(), 'Ping timeout'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 4;
              continue $sm;
            }

          case 4:
            this.q8_1 = 1;
            continue $sm;
          case 5:
            this.q8_1 = 6;
            continue $sm;
          case 6:
            this.r8_1 = 8;
            this.q8_1 = 9;
            continue $sm;
          case 7:
            this.r8_1 = 8;
            if (this.t8_1 instanceof CancellationException) {
              var ignore = this.t8_1;
              this.q8_1 = 9;
              continue $sm;
            } else {
              if (this.t8_1 instanceof ClosedReceiveChannelException) {
                var ignore_0 = this.t8_1;
                this.q8_1 = 9;
                continue $sm;
              } else {
                if (this.t8_1 instanceof ClosedSendChannelException) {
                  var ignore_1 = this.t8_1;
                  this.q8_1 = 9;
                  continue $sm;
                } else {
                  if (this.t8_1 instanceof ClosedByteChannelException) {
                    var ignore_2 = this.t8_1;
                    this.q8_1 = 9;
                    continue $sm;
                  } else {
                    throw this.t8_1;
                  }
                }
              }
            }

          case 8:
            throw this.t8_1;
          case 9:
            this.r8_1 = 8;
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 8) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(pinger$slambda).p26 = function ($this$launch, completion) {
    var i = new pinger$slambda(this.k39_1, this.l39_1, this.m39_1, this.n39_1, this.o39_1, completion);
    i.p39_1 = $this$launch;
    return i;
  };
  function pinger$slambda_0($periodMillis, $timeoutMillis, $onTimeout, $channel, $outgoing, resultContinuation) {
    var i = new pinger$slambda($periodMillis, $timeoutMillis, $onTimeout, $channel, $outgoing, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function pinger$lambda($actorJob) {
    return function (it) {
      $actorJob.x1b();
      return Unit$instance;
    };
  }
  var properties_initialized_PingPong_kt_fbfhmc;
  function _init_properties_PingPong_kt__9aqxey() {
    var state = properties_initialized_PingPong_kt_fbfhmc;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_PingPong_kt_fbfhmc = 0;
    try {
      PongerCoroutineName = new CoroutineName('ws-ponger');
      PingerCoroutineName = new CoroutineName('ws-pinger');
    } catch ($p) {
      var reason = $p;
      properties_initialized_PingPong_kt_fbfhmc = 2;
      staticInitializationFailure(reason);
    }
  }
  var WebSocketChannelsConfig$Companion$instance;
  function WebSocketChannelsConfig$Companion$getInstance() {
    WebSocketChannelsConfig$static_init();
    return WebSocketChannelsConfig$Companion$instance;
  }
  var WebSocketChannelsConfig$static_init_state;
  function WebSocketChannelsConfig$static_init() {
    var state = WebSocketChannelsConfig$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WebSocketChannelsConfig);
    }
    WebSocketChannelsConfig$static_init_state = 0;
    try {
      if (WebSocketChannelsConfig$Companion$instance == null)
        new WebSocketChannelsConfig$Companion();
    } catch ($p) {
      var reason = $p;
      WebSocketChannelsConfig$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WebSocketChannelsConfig$Companion() {
    WebSocketChannelsConfig$Companion$instance = this;
    // Inline function 'kotlin.apply' call
    var this_0 = new WebSocketChannelsConfig();
    this_0.b33_1 = this_0.s39();
    this_0.c33_1 = this_0.s39();
    this.a33_1 = this_0;
  }
  function WebSocketChannelsConfig() {
    WebSocketChannelsConfig$Companion$getInstance();
    WebSocketChannelsConfig$static_init();
    this.b33_1 = ChannelConfig$Companion$getInstance().t39_1;
    this.c33_1 = ChannelConfig$Companion$getInstance().t39_1;
  }
  protoOf(WebSocketChannelsConfig).s39 = function () {
    return ChannelConfig$Companion$getInstance().t39_1;
  };
  function from(_this__u8e3s4, config) {
    // Inline function 'kotlin.with' call
    var tmp;
    if (config.u39_1 === 2147483647) {
      tmp = Channel(2147483647);
    } else if (config.v39_1.equals(ChannelOverflow$SUSPEND$getInstance())) {
      tmp = Channel(config.u39_1, BufferOverflow$SUSPEND$getInstance());
    } else if (config.v39_1.equals(ChannelOverflow$CLOSE$getInstance())) {
      tmp = new BoundedChannel(config.u39_1);
    } else {
      // Inline function 'kotlin.error' call
      var message = 'Unsupported channel config.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  var ChannelConfig$Companion$instance;
  function ChannelConfig$Companion$getInstance() {
    ChannelConfig$static_init();
    return ChannelConfig$Companion$instance;
  }
  var ChannelConfig$static_init_state;
  function ChannelConfig$static_init() {
    var state = ChannelConfig$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelConfig);
    }
    ChannelConfig$static_init_state = 0;
    try {
      if (ChannelConfig$Companion$instance == null)
        new ChannelConfig$Companion();
    } catch ($p) {
      var reason = $p;
      ChannelConfig$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelConfig$Companion() {
    ChannelConfig$Companion$instance = this;
    this.t39_1 = new ChannelConfig(2147483647, ChannelOverflow$SUSPEND$getInstance());
  }
  function ChannelConfig(capacity, onOverflow) {
    ChannelConfig$Companion$getInstance();
    ChannelConfig$static_init();
    this.u39_1 = capacity;
    this.v39_1 = onOverflow;
  }
  protoOf(ChannelConfig).w39 = function () {
    return this.v39_1.equals(ChannelOverflow$SUSPEND$getInstance()) && !(this.u39_1 === 2147483647);
  };
  var ChannelOverflow$static_init_state;
  function ChannelOverflow$static_init() {
    var state = ChannelOverflow$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelOverflow);
    }
    ChannelOverflow$static_init_state = 0;
    try {
      ChannelOverflow$SUSPEND$instance = new ChannelOverflow('SUSPEND', 0);
      ChannelOverflow$CLOSE$instance = new ChannelOverflow('CLOSE', 1);
    } catch ($p) {
      var reason = $p;
      ChannelOverflow$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var ChannelOverflow$SUSPEND$instance;
  var ChannelOverflow$CLOSE$instance;
  function ChannelOverflow$SUSPEND$getInstance() {
    ChannelOverflow$static_init();
    return ChannelOverflow$SUSPEND$instance;
  }
  function ChannelOverflow$CLOSE$getInstance() {
    ChannelOverflow$static_init();
    return ChannelOverflow$CLOSE$instance;
  }
  function ChannelOverflow(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var BoundedChannel$Companion$instance;
  function BoundedChannel$Companion$BoundedChannel$Companion$createDelegate$lambda($channel) {
    return function (it) {
      var tmp;
      if ($channel._v == null) {
        throwUninitializedPropertyAccessException('channel');
      } else {
        tmp = $channel._v;
      }
      if (!tmp.q1p()) {
        var tmp_0;
        if ($channel._v == null) {
          throwUninitializedPropertyAccessException('channel');
        } else {
          tmp_0 = $channel._v;
        }
        tmp_0.q1r(new ChannelOverflowException('Channel overflowed'));
      }
      return Unit$instance;
    };
  }
  function BoundedChannel$Companion() {
  }
  protoOf(BoundedChannel$Companion).x39 = function (capacity) {
    var channel = {_v: null};
    var tmp = BufferOverflow$DROP_OLDEST$getInstance();
    // Inline function 'kotlin.also' call
    var this_0 = Channel(capacity, tmp, BoundedChannel$Companion$BoundedChannel$Companion$createDelegate$lambda(channel));
    channel._v = this_0;
    return this_0;
  };
  function BoundedChannel(capacity, delegate) {
    delegate = delegate === VOID ? BoundedChannel$Companion$instance.x39(capacity) : delegate;
    this.y39_1 = delegate;
  }
  protoOf(BoundedChannel).z39 = function (element) {
    var result = this.y39_1.m1r(element);
    if (!ChannelResult$__get_isSuccess__impl__hfis29(result) && !ChannelResult$__get_isClosed__impl__kdsl42(result)) {
      this.q1r(new ChannelOverflowException('Channel overflowed'));
    }
    return result;
  };
  protoOf(BoundedChannel).m1r = function (element) {
    return this.z39(element);
  };
  protoOf(BoundedChannel).a3a = function (element, $completion) {
    return this.y39_1.l1r(element, $completion);
  };
  protoOf(BoundedChannel).l1r = function (element, $completion) {
    return this.a3a(element, $completion);
  };
  protoOf(BoundedChannel).q1r = function (cause) {
    return this.y39_1.q1r(cause);
  };
  protoOf(BoundedChannel).q1p = function () {
    return this.y39_1.q1p();
  };
  protoOf(BoundedChannel).b3a = function ($completion) {
    return this.y39_1.o1r($completion);
  };
  protoOf(BoundedChannel).o1r = function ($completion) {
    return this.b3a($completion);
  };
  protoOf(BoundedChannel).t = function () {
    return this.y39_1.t();
  };
  protoOf(BoundedChannel).w1b = function (cause) {
    this.y39_1.w1b(cause);
  };
  function ChannelOverflowException(message) {
    RuntimeException$RuntimeException_init_$Init$(message, this);
    captureStack(this, ChannelOverflowException);
  }
  function WebSocketExtension() {
  }
  function WebSocketExtensionsConfig() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.e3a_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.f3a_1 = [false, false, false];
  }
  protoOf(WebSocketExtensionsConfig).t2j = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.e3a_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = item();
      destination.c1(tmp$ret$2);
    }
    return destination;
  };
  function WebSocketExtensionHeader$parametersToString($this) {
    return $this.h3a_1.r() ? '' : '; ' + joinToString($this.h3a_1, ';');
  }
  function WebSocketExtensionHeader(name, parameters) {
    this.g3a_1 = name;
    this.h3a_1 = parameters;
  }
  protoOf(WebSocketExtensionHeader).toString = function () {
    return this.g3a_1 + ' ' + WebSocketExtensionHeader$parametersToString(this);
  };
  function parseWebSocketExtensions(value) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(value, [',']);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var extension = split(item, [';']);
      // Inline function 'kotlin.text.trim' call
      var this_1 = first(extension);
      var name = toString(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
      // Inline function 'kotlin.collections.map' call
      var this_2 = drop(extension, 1);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_0 = this_2.t();
      while (_iterator__ex2g4s_0.u()) {
        var item_0 = _iterator__ex2g4s_0.v();
        // Inline function 'kotlin.text.trim' call
        var tmp$ret$6 = toString(trim(isCharSequence(item_0) ? item_0 : THROW_CCE()));
        destination_0.c1(tmp$ret$6);
      }
      var parameters = destination_0;
      var tmp$ret$2 = new WebSocketExtensionHeader(name, parameters);
      destination.c1(tmp$ret$2);
    }
    return destination;
  }
  function WebSocketSession() {
  }
  function close(_this__u8e3s4, reason, $completion) {
    reason = reason === VOID ? CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), '') : reason;
    return (new $closeCOROUTINE$(_this__u8e3s4, reason, $completion)).y8();
  }
  function closeExceptionally(_this__u8e3s4, cause, $completion) {
    var tmp;
    if (cause instanceof CancellationException) {
      tmp = CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), '');
    } else {
      var message = utf8Truncate(cause.toString(), 123);
      tmp = CloseReason$CloseReason_init_$Create$(CloseReason$Codes$INTERNAL_ERROR$getInstance(), message);
    }
    var reason = tmp;
    return close(_this__u8e3s4, reason, $completion);
  }
  function $closeCOROUTINE$(_this__u8e3s4, reason, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.q3a_1 = _this__u8e3s4;
    this.r3a_1 = reason;
  }
  protoOf($closeCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = this.q3a_1.z32(Frame$Close$Close_init_$Create$(this.r3a_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q8_1 = 2;
            suspendResult = this.q3a_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.r8_1 = 4;
            this.q8_1 = 5;
            continue $sm;
          case 3:
            this.r8_1 = 4;
            if (this.t8_1 instanceof Error) {
              var _unused_var__etf5q3 = this.t8_1;
              this.q8_1 = 5;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 4:
            throw this.t8_1;
          case 5:
            this.r8_1 = 4;
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 4) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  var Frame$Binary$static_init_state;
  function Frame$Binary$static_init() {
    var state = Frame$Binary$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Binary);
    }
    Frame$Binary$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Binary$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Binary$Binary_init_$Init$(fin, data, $this) {
    Frame$Binary$static_init();
    Frame$Binary.call($this, fin, data, false, false, false);
    return $this;
  }
  function Frame$Binary$Binary_init_$Create$(fin, data) {
    return Frame$Binary$Binary_init_$Init$(fin, data, objectCreate(protoOf(Frame$Binary)));
  }
  var Frame$Text$static_init_state;
  function Frame$Text$static_init() {
    var state = Frame$Text$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Text);
    }
    Frame$Text$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Text$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Text$Text_init_$Init$(fin, data, $this) {
    Frame$Text$static_init();
    Frame$Text.call($this, fin, data, false, false, false);
    return $this;
  }
  function Frame$Text$Text_init_$Init$_0(text, $this) {
    Frame$Text$static_init();
    Frame$Text$Text_init_$Init$(true, toByteArray(text), $this);
    return $this;
  }
  function Frame$Text$Text_init_$Create$(text) {
    return Frame$Text$Text_init_$Init$_0(text, objectCreate(protoOf(Frame$Text)));
  }
  var Frame$Close$static_init_state;
  function Frame$Close$static_init() {
    var state = Frame$Close$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Close);
    }
    Frame$Close$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Close$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Close$Close_init_$Init$(reason, $this) {
    Frame$Close$static_init();
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    builder.x18(reason.g32_1);
    writeText(builder, reason.h32_1);
    Frame$Close$Close_init_$Init$_0(builder, $this);
    return $this;
  }
  function Frame$Close$Close_init_$Create$(reason) {
    return Frame$Close$Close_init_$Init$(reason, objectCreate(protoOf(Frame$Close)));
  }
  function Frame$Close$Close_init_$Init$_0(packet, $this) {
    Frame$Close$static_init();
    Frame$Close.call($this, readByteArray(packet));
    return $this;
  }
  function Frame$Close$Close_init_$Init$_1($this) {
    Frame$Close$static_init();
    Frame$Close.call($this, Frame$Companion$getInstance().o36_1);
    return $this;
  }
  function Frame$Close$Close_init_$Create$_0() {
    return Frame$Close$Close_init_$Init$_1(objectCreate(protoOf(Frame$Close)));
  }
  var Frame$Ping$static_init_state;
  function Frame$Ping$static_init() {
    var state = Frame$Ping$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Ping);
    }
    Frame$Ping$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Ping$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Frame$Pong$static_init_state;
  function Frame$Pong$static_init() {
    var state = Frame$Pong$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Pong);
    }
    Frame$Pong$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Pong$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Frame$Companion$instance;
  function Frame$Companion$getInstance() {
    Frame$static_init();
    return Frame$Companion$instance;
  }
  var Frame$static_init_state;
  function Frame$static_init() {
    var state = Frame$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame);
    }
    Frame$static_init_state = 0;
    try {
      if (Frame$Companion$instance == null)
        new Frame$Companion();
    } catch ($p) {
      var reason = $p;
      Frame$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Binary(fin, data, rsv1, rsv2, rsv3) {
    rsv1 = rsv1 === VOID ? false : rsv1;
    rsv2 = rsv2 === VOID ? false : rsv2;
    rsv3 = rsv3 === VOID ? false : rsv3;
    Frame$Binary$static_init();
    Frame.call(this, fin, FrameType$BINARY$getInstance(), data, NonDisposableHandle$instance, rsv1, rsv2, rsv3);
  }
  function Frame$Text(fin, data, rsv1, rsv2, rsv3) {
    rsv1 = rsv1 === VOID ? false : rsv1;
    rsv2 = rsv2 === VOID ? false : rsv2;
    rsv3 = rsv3 === VOID ? false : rsv3;
    Frame$Text$static_init();
    Frame.call(this, fin, FrameType$TEXT$getInstance(), data, NonDisposableHandle$instance, rsv1, rsv2, rsv3);
  }
  function Frame$Close(data) {
    Frame$Close$static_init();
    Frame.call(this, true, FrameType$CLOSE$getInstance(), data, NonDisposableHandle$instance, false, false, false);
  }
  function Frame$Ping(data) {
    Frame$Ping$static_init();
    Frame.call(this, true, FrameType$PING$getInstance(), data, NonDisposableHandle$instance, false, false, false);
  }
  function Frame$Pong(data, disposableHandle) {
    disposableHandle = disposableHandle === VOID ? NonDisposableHandle$instance : disposableHandle;
    Frame$Pong$static_init();
    Frame.call(this, true, FrameType$PONG$getInstance(), data, disposableHandle, false, false, false);
  }
  function Frame$Companion() {
    Frame$Companion$instance = this;
    this.o36_1 = new Int8Array(0);
  }
  protoOf(Frame$Companion).p36 = function (fin, frameType, data, rsv1, rsv2, rsv3) {
    switch (frameType.a1_1) {
      case 1:
        var tmp = new Frame$Binary(fin, data, rsv1, rsv2, rsv3);
        break;
      case 0:
        tmp = new Frame$Text(fin, data, rsv1, rsv2, rsv3);
        break;
      case 2:
        tmp = new Frame$Close(data);
        break;
      case 3:
        tmp = new Frame$Ping(data);
        break;
      case 4:
        tmp = new Frame$Pong(data, NonDisposableHandle$instance);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  function Frame(fin, frameType, data, disposableHandle, rsv1, rsv2, rsv3) {
    Frame$Companion$getInstance();
    disposableHandle = disposableHandle === VOID ? NonDisposableHandle$instance : disposableHandle;
    rsv1 = rsv1 === VOID ? false : rsv1;
    rsv2 = rsv2 === VOID ? false : rsv2;
    rsv3 = rsv3 === VOID ? false : rsv3;
    Frame$static_init();
    this.n32_1 = fin;
    this.o32_1 = frameType;
    this.p32_1 = data;
    this.q32_1 = disposableHandle;
    this.r32_1 = rsv1;
    this.s32_1 = rsv2;
    this.t32_1 = rsv3;
    validateSize(this);
  }
  protoOf(Frame).toString = function () {
    return 'Frame ' + this.o32_1.toString() + ' (fin=' + this.n32_1 + ', buffer len = ' + this.p32_1.length + ')';
  };
  function get_OUTGOING_CHANNEL_CAPACITY() {
    return OUTGOING_CHANNEL_CAPACITY;
  }
  var OUTGOING_CHANNEL_CAPACITY;
  //region block: post-declaration
  protoOf(DefaultWebSocketSessionImpl).z32 = send;
  defineProp(protoOf(FrameTooBigException), 'message', function () {
    return this.e();
  });
  protoOf(BoundedChannel).s1r = close$default;
  protoOf(BoundedChannel).u1r = cancel$default;
  //endregion
  //region block: init
  CloseReason$Codes$static_init_state = 1;
  CloseReason$Companion$instance = new CloseReason$Companion();
  DefaultWebSocketSessionImpl$static_init_state = 1;
  properties_initialized_DefaultWebSocketSession_kt_6cjlhc = 1;
  NonDisposableHandle$instance = new NonDisposableHandle();
  FrameType$static_init_state = 1;
  properties_initialized_PingPong_kt_fbfhmc = 1;
  WebSocketChannelsConfig$static_init_state = 1;
  ChannelConfig$static_init_state = 1;
  ChannelOverflow$static_init_state = 1;
  BoundedChannel$Companion$instance = new BoundedChannel$Companion();
  Frame$Binary$static_init_state = 1;
  Frame$Text$static_init_state = 1;
  Frame$Close$static_init_state = 1;
  Frame$Ping$static_init_state = 1;
  Frame$Pong$static_init_state = 1;
  Frame$static_init_state = 1;
  OUTGOING_CHANNEL_CAPACITY = null;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = CloseReason$Codes$CLOSED_ABNORMALLY$getInstance;
  _.$_$.b = CloseReason$Codes$NORMAL$getInstance;
  _.$_$.c = CloseReason$Codes$Companion$getInstance;
  _.$_$.d = WebSocketChannelsConfig$Companion$getInstance;
  _.$_$.e = send;
  _.$_$.f = Frame$Binary$Binary_init_$Create$;
  _.$_$.g = Frame$Close$Close_init_$Create$;
  _.$_$.h = Frame$Text$Text_init_$Create$;
  _.$_$.i = CloseReason;
  _.$_$.j = DefaultWebSocketSession_0;
  _.$_$.k = DefaultWebSocketSession;
  _.$_$.l = WebSocketChannelsConfig;
  _.$_$.m = WebSocketExtensionsConfig;
  _.$_$.n = WebSocketExtension;
  _.$_$.o = WebSocketSession;
  _.$_$.p = from;
  _.$_$.q = parseWebSocketExtensions;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-websockets.js.map
