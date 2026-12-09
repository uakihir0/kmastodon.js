(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './ktor-ktor-utils.js', './kotlinx-atomicfu.js', './ktor-ktor-events.js', './ktor-ktor-io.js', './ktor-ktor-http.js', './kotlinx-io-kotlinx-io-core.js', './ktor-ktor-http-cio.js', './ktor-ktor-websockets.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-atomicfu.js'), require('./ktor-ktor-events.js'), require('./ktor-ktor-io.js'), require('./ktor-ktor-http.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./ktor-ktor-http-cio.js'), require('./ktor-ktor-websockets.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-events'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-events' was not found. Please, check whether 'ktor-ktor-events' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-http-cio'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-http-cio' was not found. Please, check whether 'ktor-ktor-http-cio' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-websockets'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-websockets' was not found. Please, check whether 'ktor-ktor-websockets' is loaded prior to 'ktor-ktor-client-core'.");
    }
    globalThis['ktor-ktor-client-core'] = factory(typeof globalThis['ktor-ktor-client-core'] === 'undefined' ? {} : globalThis['ktor-ktor-client-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-atomicfu'], globalThis['ktor-ktor-events'], globalThis['ktor-ktor-io'], globalThis['ktor-ktor-http'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['ktor-ktor-http-cio'], globalThis['ktor-ktor-websockets']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_atomicfu, kotlin_io_ktor_ktor_events, kotlin_io_ktor_ktor_io, kotlin_io_ktor_ktor_http, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_io_ktor_ktor_http_cio, kotlin_io_ktor_ktor_websockets) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var Job$Key$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var protoOf = kotlin_kotlin.$_$.sb;
  var objectCreate = kotlin_kotlin.$_$.rb;
  var CancellationException = kotlin_kotlin.$_$.f8;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.q3;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.n1;
  var CoroutineImpl = kotlin_kotlin.$_$.y8;
  var THROW_CCE = kotlin_kotlin.$_$.qf;
  var PipelineContext = kotlin_io_ktor_ktor_utils.$_$.m;
  var toString = kotlin_kotlin.$_$.wb;
  var getKClassFromExpression = kotlin_kotlin.$_$.lc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.j4;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.g8;
  var initMetadataForLambda = kotlin_kotlin.$_$.ya;
  var VOID = kotlin_kotlin.$_$.c;
  var constructCallableReference = kotlin_kotlin.$_$.la;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.va;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var AttributesJsFn = kotlin_io_ktor_ktor_utils.$_$.s;
  var Events = kotlin_io_ktor_ktor_events.$_$.b;
  var AttributeKey = kotlin_io_ktor_ktor_utils.$_$.r;
  var AutoCloseable = kotlin_kotlin.$_$.ze;
  var isInterface = kotlin_kotlin.$_$.ib;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.i3;
  var PlatformUtils$getInstance = kotlin_io_ktor_ktor_utils.$_$.a;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var ByteReadChannel = kotlin_io_ktor_ktor_io.$_$.k1;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.j2;
  var arrayOf = kotlin_kotlin.$_$.eg;
  var createKType = kotlin_kotlin.$_$.kc;
  var TypeInfo = kotlin_io_ktor_ktor_utils.$_$.p;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var instanceOf = kotlin_io_ktor_ktor_utils.$_$.q;
  var NullBody$instance = kotlin_io_ktor_ktor_http.$_$.a;
  var equals = kotlin_kotlin.$_$.na;
  var cancel_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.p1;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.d9;
  var IllegalStateException = kotlin_kotlin.$_$.kf;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.h4;
  var captureStack = kotlin_kotlin.$_$.da;
  var defineProp = kotlin_kotlin.$_$.ma;
  var UnsupportedOperationException = kotlin_kotlin.$_$.cg;
  var UnsupportedOperationException$UnsupportedOperationException_init_$Init$ = kotlin_kotlin.$_$.u4;
  var trimIndent = kotlin_kotlin.$_$.se;
  var ByteReadChannel_0 = kotlin_io_ktor_ktor_io.$_$.j1;
  var contentLength = kotlin_io_ktor_ktor_http.$_$.q1;
  var fromInt = kotlin_kotlin.$_$.o9;
  var readBuffer = kotlin_io_ktor_ktor_io.$_$.h;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var IllegalStateException$IllegalStateException_init_$Init$_0 = kotlin_kotlin.$_$.i4;
  var initMetadataForInterface = kotlin_kotlin.$_$.xa;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.pg;
  var GlobalScope$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i;
  var writer = kotlin_io_ktor_ktor_io.$_$.w1;
  var OutgoingContent$WriteChannelContent = kotlin_io_ktor_ktor_http.$_$.x;
  var OutgoingContent$ReadChannelContent = kotlin_io_ktor_ktor_http.$_$.w;
  var ByteReadChannel$Companion$getInstance = kotlin_io_ktor_ktor_io.$_$.c;
  var OutgoingContent$NoContent = kotlin_io_ktor_ktor_http.$_$.u;
  var OutgoingContent$ProtocolUpgrade = kotlin_io_ktor_ktor_http.$_$.v;
  var OutgoingContent$ByteArrayContent = kotlin_io_ktor_ktor_http.$_$.s;
  var OutgoingContent$ContentWrapper = kotlin_io_ktor_ktor_http.$_$.t;
  var WriterScope = kotlin_io_ktor_ktor_io.$_$.m1;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var OutgoingContent = kotlin_io_ktor_ktor_http.$_$.y;
  var get_job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r1;
  var async = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m1;
  var emptySet = kotlin_kotlin.$_$.m6;
  var HttpHeaders$getInstance = kotlin_io_ktor_ktor_http.$_$.i;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.z2;
  var UnsafeHeaderException = kotlin_io_ktor_ktor_http.$_$.k1;
  var CancellationException$CancellationException_init_$Create$_0 = kotlin_kotlin.$_$.o3;
  var CoroutineName = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.g1;
  var getKClass = kotlin_kotlin.$_$.mc;
  var getStarKTypeProjection = kotlin_kotlin.$_$.nc;
  var ioDispatcher = kotlin_io_ktor_ktor_io.$_$.t1;
  var SilentSupervisor = kotlin_io_ktor_ktor_utils.$_$.u;
  var atomic$int$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.e;
  var lazy = kotlin_kotlin.$_$.og;
  var KProperty1 = kotlin_kotlin.$_$.rc;
  var getPropertyCallableRef = kotlin_kotlin.$_$.qa;
  var CompletableJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.d1;
  var KtMutableMap = kotlin_kotlin.$_$.j5;
  var createInvariantKTypeProjection = kotlin_kotlin.$_$.ic;
  var setOf = kotlin_kotlin.$_$.n7;
  var get = kotlin_kotlin.$_$.u8;
  var fold = kotlin_kotlin.$_$.t8;
  var minusKey = kotlin_kotlin.$_$.v8;
  var plus = kotlin_kotlin.$_$.x8;
  var CoroutineContext$Element = kotlin_kotlin.$_$.w8;
  var equals_0 = kotlin_kotlin.$_$.dd;
  var joinToString = kotlin_kotlin.$_$.w6;
  var listOf = kotlin_kotlin.$_$.d7;
  var CaseInsensitiveSet$CaseInsensitiveSet_init_$Create$ = kotlin_io_ktor_ktor_utils.$_$.e;
  var PipelinePhase = kotlin_io_ktor_ktor_utils.$_$.n;
  var isSuspendFunction = kotlin_kotlin.$_$.lb;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var get_isTraceEnabled = kotlin_io_ktor_ktor_utils.$_$.l;
  var MalformedInputException = kotlin_io_ktor_ktor_io.$_$.p;
  var Unit = kotlin_kotlin.$_$.bg;
  var KtorSimpleLogger = kotlin_io_ktor_ktor_utils.$_$.k;
  var ContentType$Application$getInstance = kotlin_io_ktor_ktor_http.$_$.b;
  var toLong = kotlin_kotlin.$_$.me;
  var contentType = kotlin_io_ktor_ktor_http.$_$.r1;
  var isByteArray = kotlin_kotlin.$_$.cb;
  var ContentType$Text$getInstance = kotlin_io_ktor_ktor_http.$_$.f;
  var TextContent = kotlin_io_ktor_ktor_http.$_$.d1;
  var Long = kotlin_kotlin.$_$.lf;
  var copyTo = kotlin_io_ktor_ktor_io.$_$.e;
  var rethrowCloseCauseIfNeeded = kotlin_io_ktor_ktor_io.$_$.v1;
  var ContentType$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.c;
  var ContentType$MultiPart$getInstance = kotlin_io_ktor_ktor_http.$_$.e;
  var CIOMultipartDataBase = kotlin_io_ktor_ktor_http_cio.$_$.a;
  var MultiPartData = kotlin_io_ktor_ktor_http.$_$.q;
  var cancel_1 = kotlin_io_ktor_ktor_io.$_$.p1;
  var HttpStatusCode = kotlin_io_ktor_ktor_http.$_$.g1;
  var ByteChannel = kotlin_io_ktor_ktor_io.$_$.i1;
  var writer_0 = kotlin_io_ktor_ktor_io.$_$.x1;
  var invokeOnCompletion = kotlin_io_ktor_ktor_io.$_$.s1;
  var attachJob = kotlin_io_ktor_ktor_io.$_$.n1;
  var attachWriterJob = kotlin_io_ktor_ktor_io.$_$.o1;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.m;
  var Source = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.h;
  var readText = kotlin_io_ktor_ktor_io.$_$.u1;
  var toInt = kotlin_kotlin.$_$.ke;
  var reversed = kotlin_kotlin.$_$.m7;
  var Attributes = kotlin_io_ktor_ktor_utils.$_$.t;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.l3;
  var Charsets$getInstance = kotlin_io_ktor_ktor_io.$_$.b;
  var toList = kotlin_kotlin.$_$.v7;
  var sortedWith = kotlin_kotlin.$_$.q7;
  var Collection = kotlin_kotlin.$_$.z4;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.u3;
  var charSequenceLength = kotlin_kotlin.$_$.ia;
  var get_name = kotlin_io_ktor_ktor_io.$_$.t;
  var roundToInt = kotlin_kotlin.$_$.yb;
  var firstOrNull = kotlin_kotlin.$_$.p6;
  var FunctionAdapter = kotlin_kotlin.$_$.aa;
  var Comparator = kotlin_kotlin.$_$.df;
  var hashCode = kotlin_kotlin.$_$.sa;
  var compareValues = kotlin_kotlin.$_$.e8;
  var charset = kotlin_io_ktor_ktor_http.$_$.p1;
  var withCharset = kotlin_io_ktor_ktor_http.$_$.g2;
  var charset_0 = kotlin_io_ktor_ktor_http.$_$.o1;
  var readText_0 = kotlin_io_ktor_ktor_io.$_$.y;
  var HttpStatusCode$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.l;
  var listOf_0 = kotlin_kotlin.$_$.c7;
  var plus_0 = kotlin_kotlin.$_$.i7;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.y2;
  var checkIndexOverflow = kotlin_kotlin.$_$.r5;
  var get_lastIndex = kotlin_kotlin.$_$.z6;
  var get_authority = kotlin_io_ktor_ktor_http.$_$.n1;
  var takeFrom = kotlin_io_ktor_ktor_http.$_$.f2;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.g;
  var substringBefore = kotlin_kotlin.$_$.be;
  var isSecure = kotlin_io_ktor_ktor_http.$_$.z1;
  var HttpMethod$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.j;
  var setOf_0 = kotlin_kotlin.$_$.o7;
  var EventDefinition = kotlin_io_ktor_ktor_events.$_$.a;
  var KFunctionImpl = kotlin_kotlin.$_$.hc;
  var initMetadataForFunctionReference = kotlin_kotlin.$_$.wa;
  var SupervisorJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l1;
  var cancel_2 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.q1;
  var Random$Default$getInstance = kotlin_kotlin.$_$.i2;
  var equalsLong = kotlin_kotlin.$_$.n9;
  var delay = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l;
  var toLongOrNull = kotlin_kotlin.$_$.le;
  var multiply = kotlin_kotlin.$_$.s9;
  var compare = kotlin_kotlin.$_$.i9;
  var toNumber = kotlin_kotlin.$_$.z9;
  var numberToLong = kotlin_kotlin.$_$.u9;
  var add = kotlin_kotlin.$_$.f9;
  var Result$Companion$instance = kotlin_kotlin.$_$.p2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.o;
  var createFailure = kotlin_kotlin.$_$.hg;
  var Result$exceptionOrNull_impl_zaq091 = kotlin_kotlin.$_$.p;
  var toString_0 = kotlin_kotlin.$_$.sg;
  var trimMargin = kotlin_kotlin.$_$.te;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.d;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e1;
  var isWebsocket = kotlin_io_ktor_ktor_http.$_$.a2;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.k2;
  var DurationUnit$MILLISECONDS$getInstance = kotlin_kotlin.$_$.u1;
  var toDuration = kotlin_kotlin.$_$.xe;
  var delay_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m;
  var KProperty0 = kotlin_kotlin.$_$.qc;
  var Exception = kotlin_kotlin.$_$.if;
  var createKTypeParameter = kotlin_kotlin.$_$.jc;
  var NullBody = kotlin_io_ktor_ktor_http.$_$.r;
  var WebSocketSession = kotlin_io_ktor_ktor_websockets.$_$.o;
  var DefaultWebSocketSession = kotlin_io_ktor_ktor_websockets.$_$.k;
  var generateNonce = kotlin_io_ktor_ktor_utils.$_$.c1;
  var Base64$Default$getInstance = kotlin_kotlin.$_$.a2;
  var HeadersBuilder = kotlin_io_ktor_ktor_http.$_$.f1;
  var emptyList = kotlin_kotlin.$_$.k6;
  var addAll = kotlin_kotlin.$_$.n5;
  var parseWebSocketExtensions = kotlin_io_ktor_ktor_websockets.$_$.q;
  var WebSocketExtensionsConfig = kotlin_io_ktor_ktor_websockets.$_$.m;
  var WebSocketChannelsConfig = kotlin_io_ktor_ktor_websockets.$_$.l;
  var WebSocketChannelsConfig$Companion$getInstance = kotlin_io_ktor_ktor_websockets.$_$.d;
  var DefaultWebSocketSession_0 = kotlin_io_ktor_ktor_websockets.$_$.j;
  var IllegalStateException$IllegalStateException_init_$Init$_1 = kotlin_kotlin.$_$.k4;
  var KtList = kotlin_kotlin.$_$.e5;
  var WebSocketExtension = kotlin_io_ktor_ktor_websockets.$_$.n;
  var URLBuilder = kotlin_io_ktor_ktor_http.$_$.j1;
  var takeFrom_0 = kotlin_io_ktor_ktor_http.$_$.e2;
  var appendAll = kotlin_io_ktor_ktor_utils.$_$.b1;
  var putAll = kotlin_io_ktor_ktor_utils.$_$.e1;
  var set = kotlin_io_ktor_ktor_http.$_$.c2;
  var GMTDate = kotlin_io_ktor_ktor_utils.$_$.h;
  var Pipeline = kotlin_io_ktor_ktor_utils.$_$.o;
  var formUrlEncode = kotlin_io_ktor_ktor_http.$_$.v1;
  var toByteArray_0 = kotlin_io_ktor_ktor_io.$_$.c1;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var writeFully = kotlin_io_ktor_ktor_io.$_$.d1;
  var writeFully_0 = kotlin_io_ktor_ktor_io.$_$.n;
  var copyTo_0 = kotlin_io_ktor_ktor_io.$_$.f;
  var closeFinally = kotlin_kotlin.$_$.fg;
  var close = kotlin_io_ktor_ktor_io.$_$.q1;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.s5;
  var BytePacketBuilder = kotlin_io_ktor_ktor_io.$_$.u;
  var writeText = kotlin_io_ktor_ktor_io.$_$.e1;
  var build = kotlin_io_ktor_ktor_io.$_$.w;
  var PartData$BinaryChannelItem = kotlin_io_ktor_ktor_http.$_$.z;
  var PartData$FormItem = kotlin_io_ktor_ktor_http.$_$.c1;
  var PartData$BinaryItem = kotlin_io_ktor_ktor_http.$_$.a1;
  var PartData$FileItem = kotlin_io_ktor_ktor_http.$_$.b1;
  var toString_1 = kotlin_kotlin.$_$.ne;
  var take = kotlin_kotlin.$_$.ee;
  var writePacket = kotlin_io_ktor_ktor_io.$_$.o;
  var Headers$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.h;
  var get_remaining = kotlin_io_ktor_ktor_io.$_$.z;
  var isNumber = kotlin_kotlin.$_$.jb;
  var getStringHashCode = kotlin_kotlin.$_$.ra;
  var quote = kotlin_io_ktor_ktor_http.$_$.b2;
  var isQuoted = kotlin_io_ktor_ktor_http.$_$.y1;
  var ByteReadPacket = kotlin_io_ktor_ktor_io.$_$.v;
  var decode = kotlin_io_ktor_ktor_io.$_$.q;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.r;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.q;
  var get_ByteArrayPool = kotlin_io_ktor_ktor_io.$_$.f1;
  var readAvailable = kotlin_io_ktor_ktor_io.$_$.g;
  var KtMutableList = kotlin_kotlin.$_$.h5;
  var HttpProtocolVersion$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.k;
  var CoroutineScope_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h1;
  var flatten = kotlin_kotlin.$_$.s6;
  var copyToArray = kotlin_kotlin.$_$.h6;
  var await_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k;
  var CancellationException_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.b1;
  var cancel_3 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.o1;
  var headersOf = kotlin_io_ktor_ktor_http.$_$.w1;
  var intercepted = kotlin_kotlin.$_$.j8;
  var CancellableContinuationImpl = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.a1;
  var arrayConcat = kotlin_kotlin.$_$.a;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var SafeContinuation$SafeContinuation_init_$Create$ = kotlin_kotlin.$_$.r3;
  var Error$Error_init_$Create$ = kotlin_kotlin.$_$.w3;
  var CloseReason$Codes$Companion$getInstance = kotlin_io_ktor_ktor_websockets.$_$.c;
  var CloseReason$Codes$CLOSED_ABNORMALLY$getInstance = kotlin_io_ktor_ktor_websockets.$_$.a;
  var Frame$Text$Text_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.h;
  var Frame$Binary$Binary_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.f;
  var CloseReason = kotlin_io_ktor_ktor_websockets.$_$.i;
  var Frame$Close$Close_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.g;
  var CloseReason$Codes$NORMAL$getInstance = kotlin_io_ktor_ktor_websockets.$_$.b;
  var decodeToString = kotlin_kotlin.$_$.ad;
  var cancelConsumed = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.w;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c1;
  var Channel$Factory$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f;
  var from = kotlin_io_ktor_ktor_websockets.$_$.p;
  var send = kotlin_io_ktor_ktor_websockets.$_$.e;
  var toTypedArray = kotlin_kotlin.$_$.c8;
  var get_supportsRequestBody = kotlin_io_ktor_ktor_http.$_$.d2;
  var isEmpty = kotlin_io_ktor_ktor_http.$_$.e1;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var isNaN_0 = kotlin_kotlin.$_$.mg;
  var encodeURLParameter = kotlin_io_ktor_ktor_http.$_$.t1;
  var get_hostWithPort = kotlin_io_ktor_ktor_http.$_$.x1;
  var URLProtocol$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.n;
  //endregion
  //region block: pre-declaration
  initMetadataForLambda(HttpClient$HttpClient$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpClient$HttpClient$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(HttpClient$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpClient, 'HttpClient', VOID, VOID, [CoroutineScope, AutoCloseable], [1]);
  initMetadataForClass(HttpClientConfig, 'HttpClientConfig', HttpClientConfig);
  initMetadataForClass(HttpClientCall, 'HttpClientCall', VOID, VOID, [CoroutineScope], [0, 1]);
  initMetadataForClass(DelegatedCall, 'DelegatedCall', VOID, HttpClientCall, VOID, [0, 1]);
  initMetadataForClass(HttpResponse, 'HttpResponse', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(DelegatedResponse, 'DelegatedResponse', VOID, HttpResponse);
  function get_coroutineContext() {
    return this.w3e().n1a();
  }
  initMetadataForInterface(HttpRequest_0, 'HttpRequest', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(DelegatedRequest, 'DelegatedRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForCompanion(HttpClientCall$Companion);
  initMetadataForCoroutine(HttpClientCall$$bodyNullableCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DoubleReceiveException, 'DoubleReceiveException', VOID, IllegalStateException);
  initMetadataForClass(NoTransformationFoundException, 'NoTransformationFoundException', VOID, UnsupportedOperationException);
  initMetadataForClass(SavedHttpResponse, 'SavedHttpResponse', VOID, HttpResponse);
  initMetadataForClass(SavedHttpCall, 'SavedHttpCall', VOID, HttpClientCall, VOID, [0, 1]);
  initMetadataForClass(SavedHttpRequest, 'SavedHttpRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForCoroutine($saveCOROUTINE$, CoroutineImpl);
  initMetadataForClass(UnsupportedContentTypeException, 'UnsupportedContentTypeException', VOID, IllegalStateException);
  initMetadataForInterface(ProgressListener, 'ProgressListener', VOID, VOID, VOID, [2]);
  initMetadataForLambda(ObservableContent$ObservableContent$getContent$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(ObservableContent, 'ObservableContent', VOID, OutgoingContent$ReadChannelContent);
  initMetadataForLambda(HttpClientEngine$HttpClientEngine$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(HttpClientEngine$$executeWithinCallContextCOROUTINE$, CoroutineImpl);
  function get_supportedCapabilities() {
    return emptySet();
  }
  function install(client) {
    var tmp = HttpSendPipeline$Phases$getInstance().o3d_1;
    client.a3b_1.r2e(tmp, HttpClientEngine$HttpClientEngine$install$slambda_0(client, this, null));
  }
  initMetadataForInterface(HttpClientEngine, 'HttpClientEngine', VOID, VOID, [CoroutineScope, AutoCloseable], [1]);
  initMetadataForClass(HttpClientEngineBase, 'HttpClientEngineBase', VOID, VOID, [HttpClientEngine], [1]);
  initMetadataForClass(ClientEngineClosedException, 'ClientEngineClosedException', ClientEngineClosedException, IllegalStateException);
  initMetadataForInterface(HttpClientEngineCapability, 'HttpClientEngineCapability');
  initMetadataForClass(HttpClientEngineConfig, 'HttpClientEngineConfig', HttpClientEngineConfig);
  initMetadataForCompanion(KtorCallContextElement$Companion);
  initMetadataForClass(KtorCallContextElement, 'KtorCallContextElement', VOID, VOID, [CoroutineContext$Element]);
  initMetadataForLambda(AfterRenderHook$AfterRenderHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(AfterRenderHook, 'AfterRenderHook');
  initMetadataForLambda(AfterReceiveHook$AfterReceiveHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(AfterReceiveHook, 'AfterReceiveHook');
  initMetadataForLambda(BodyProgress$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(BodyProgress$lambda$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForClass(ResponseException, 'ResponseException', VOID, IllegalStateException);
  initMetadataForClass(RedirectResponseException, 'RedirectResponseException', VOID, ResponseException);
  initMetadataForClass(ClientRequestException, 'ClientRequestException', VOID, ResponseException);
  initMetadataForClass(ServerResponseException, 'ServerResponseException', VOID, ResponseException);
  initMetadataForLambda(addDefaultResponseValidation$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(defaultTransformers$1$content$1, VOID, VOID, OutgoingContent$ByteArrayContent);
  initMetadataForClass(defaultTransformers$1$content$2, VOID, VOID, OutgoingContent$ReadChannelContent);
  initMetadataForLambda(defaultTransformers$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(defaultTransformers$slambda$defaultTransformers$slambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(defaultTransformers$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HttpCallValidatorConfig, 'HttpCallValidatorConfig', HttpCallValidatorConfig);
  initMetadataForClass(ExceptionHandlerWrapper, 'ExceptionHandlerWrapper');
  initMetadataForClass(RequestExceptionHandlerWrapper, 'RequestExceptionHandlerWrapper');
  initMetadataForLambda(RequestError$RequestError$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RequestError, 'RequestError');
  initMetadataForLambda(ReceiveError$ReceiveError$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(ReceiveError, 'ReceiveError');
  initMetadataForLambda(HttpCallValidator$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_3, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_5, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($invoke$validateResponseCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($invoke$processExceptionCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpRequest$1, VOID, VOID, VOID, [HttpRequest_0]);
  initMetadataForClass(HttpPlainTextConfig, 'HttpPlainTextConfig', HttpPlainTextConfig);
  initMetadataForLambda(RenderRequestHook$RenderRequestHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RenderRequestHook, 'RenderRequestHook');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForLambda(HttpPlainText$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpPlainText$lambda$slambda_1, CoroutineImpl, VOID, [4]);
  initMetadataForClass(HttpRedirectConfig, 'HttpRedirectConfig', HttpRedirectConfig);
  initMetadataForLambda(HttpRedirect$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($invoke$handleCallCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(PipelineContext$proceed$ref$$invokeCOROUTINE$, CoroutineImpl);
  initMetadataForFunctionReference(SetupRequestContext$install$slambda$PipelineContext$proceed$ref, KFunctionImpl, VOID, [0]);
  initMetadataForLambda(SetupRequestContext$SetupRequestContext$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(SetupRequestContext, 'SetupRequestContext');
  initMetadataForLambda(HttpRequestLifecycle$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HttpRetryEventData, 'HttpRetryEventData');
  initMetadataForLambda(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(HttpRequestRetryConfig, 'HttpRequestRetryConfig', HttpRequestRetryConfig);
  initMetadataForClass(HttpRetryShouldRetryContext, 'HttpRetryShouldRetryContext');
  initMetadataForClass(HttpRetryDelayContext, 'HttpRetryDelayContext');
  initMetadataForClass(HttpRetryModifyRequestContext, 'HttpRetryModifyRequestContext');
  initMetadataForLambda(HttpRequestRetry$lambda$slambda, CoroutineImpl, VOID, [3]);
  initMetadataForLambda(HttpRequestRetry$lambda$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($throwOnInvalidResponseBodyCOROUTINE$, CoroutineImpl);
  initMetadataForLambda(HttpSend$Plugin$HttpSend$Plugin$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(HttpSend$DefaultSender$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpSend$Config, 'Config', HttpSend$Config);
  initMetadataForObject(HttpSend$Plugin, 'Plugin');
  initMetadataForInterface(Sender, 'Sender', VOID, VOID, VOID, [1]);
  initMetadataForClass(HttpSend$InterceptedSender, 'InterceptedSender', VOID, VOID, [Sender], [1]);
  initMetadataForClass(HttpSend$DefaultSender, 'DefaultSender', VOID, VOID, [Sender], [1]);
  initMetadataForClass(HttpSend, 'HttpSend');
  initMetadataForClass(SendCountExceedException, 'SendCountExceedException', VOID, IllegalStateException);
  initMetadataForCompanion(HttpTimeoutConfig$Companion);
  initMetadataForClass(HttpTimeoutConfig, 'HttpTimeoutConfig', HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$);
  initMetadataForObject(HttpTimeoutCapability, 'HttpTimeoutCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(HttpRequestTimeoutException, 'HttpRequestTimeoutException', VOID, IOException, [CopyableThrowable]);
  initMetadataForLambda(HttpTimeout$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(applyRequestTimeout$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(SaveBodyPluginConfig, 'SaveBodyPluginConfig', SaveBodyPluginConfig);
  initMetadataForLambda(SaveBody$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HookHandler, 'HookHandler');
  initMetadataForClass(ClientPluginBuilder, 'ClientPluginBuilder');
  initMetadataForClass(ClientPluginInstance, 'ClientPluginInstance', VOID, VOID, [AutoCloseable]);
  initMetadataForLambda(SetupRequest$SetupRequest$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(SetupRequest, 'SetupRequest');
  initMetadataForClass(Send$Sender, 'Sender', VOID, VOID, [CoroutineScope], [1]);
  initMetadataForLambda(Send$Send$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(Send, 'Send');
  initMetadataForClass(ClientPluginImpl, 'ClientPluginImpl');
  initMetadataForClass(TransformResponseBodyContext, 'TransformResponseBodyContext');
  initMetadataForClass(OnRequestContext, 'OnRequestContext');
  initMetadataForLambda(RequestHook$RequestHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RequestHook, 'RequestHook');
  initMetadataForLambda(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(TransformResponseBodyHook, 'TransformResponseBodyHook');
  initMetadataForObject(SSECapability, 'SSECapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(SSEClientContent, 'SSEClientContent', VOID, OutgoingContent$ContentWrapper);
  initMetadataForClass(DefaultClientWebSocketSession, 'DefaultClientWebSocketSession', VOID, VOID, [WebSocketSession, DefaultWebSocketSession], [1, 0]);
  initMetadataForClass(DelegatingClientWebSocketSession, 'DelegatingClientWebSocketSession', VOID, VOID, [WebSocketSession], [1, 0]);
  initMetadataForClass(ClientUpgradeContent, 'ClientUpgradeContent', VOID, OutgoingContent$NoContent, VOID, [1]);
  initMetadataForClass(WebSocketContent, 'WebSocketContent', WebSocketContent, ClientUpgradeContent, VOID, [1]);
  initMetadataForLambda(WebSockets$Plugin$WebSockets$Plugin$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForClass(WebSockets$Config, 'Config', WebSockets$Config);
  initMetadataForObject(WebSockets$Plugin, 'Plugin');
  initMetadataForClass(WebSockets, 'WebSockets');
  initMetadataForObject(WebSocketExtensionsCapability, 'WebSocketExtensionsCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForObject(WebSocketCapability, 'WebSocketCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(WebSocketException, 'WebSocketException', VOID, IllegalStateException);
  initMetadataForClass(DefaultHttpRequest, 'DefaultHttpRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForCompanion(HttpRequestBuilder$Companion);
  initMetadataForClass(HttpRequestBuilder, 'HttpRequestBuilder', HttpRequestBuilder);
  initMetadataForClass(HttpRequestData, 'HttpRequestData');
  initMetadataForClass(HttpResponseData, 'HttpResponseData');
  initMetadataForInterface(ResponseAdapter, 'ResponseAdapter');
  initMetadataForObject(HttpRequestPipeline$Phases, 'Phases');
  initMetadataForClass(HttpRequestPipeline, 'HttpRequestPipeline', HttpRequestPipeline, Pipeline, VOID, [2]);
  initMetadataForObject(HttpSendPipeline$Phases, 'Phases');
  initMetadataForClass(HttpSendPipeline, 'HttpSendPipeline', HttpSendPipeline, Pipeline, VOID, [2]);
  initMetadataForClass(FormDataContent, 'FormDataContent', VOID, OutgoingContent$ByteArrayContent);
  initMetadataForCoroutine(MultiPartFormDataContent$$writeToCOROUTINE$, CoroutineImpl);
  initMetadataForClass(MultiPartFormDataContent, 'MultiPartFormDataContent', VOID, OutgoingContent$WriteChannelContent, VOID, [1]);
  initMetadataForClass(PreparedPart, 'PreparedPart');
  initMetadataForClass(PreparedPart$InputPart, 'InputPart', VOID, PreparedPart);
  initMetadataForClass(PreparedPart$ChannelPart, 'ChannelPart', VOID, PreparedPart);
  initMetadataForClass(FormBuilder, 'FormBuilder');
  initMetadataForClass(FormPart, 'FormPart');
  initMetadataForClass(InputProvider, 'InputProvider');
  initMetadataForClass(ChannelProvider, 'ChannelProvider');
  initMetadataForClass(DefaultHttpResponse, 'DefaultHttpResponse', VOID, HttpResponse);
  initMetadataForCoroutine($bodyAsTextCOROUTINE$, CoroutineImpl);
  initMetadataForObject(HttpResponsePipeline$Phases, 'Phases');
  initMetadataForClass(HttpResponsePipeline, 'HttpResponsePipeline', HttpResponsePipeline, Pipeline, VOID, [2]);
  initMetadataForObject(HttpReceivePipeline$Phases, 'Phases');
  initMetadataForClass(HttpReceivePipeline, 'HttpReceivePipeline', HttpReceivePipeline, Pipeline, VOID, [2]);
  initMetadataForClass(HttpResponseContainer, 'HttpResponseContainer');
  initMetadataForCoroutine(HttpStatement$$fetchResponseCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpStatement, 'HttpStatement', VOID, VOID, VOID, [1, 0, 2]);
  initMetadataForLambda(observable$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(HttpResponseReceiveFail, 'HttpResponseReceiveFail');
  initMetadataForObject(EmptyContent, 'EmptyContent', VOID, OutgoingContent$NoContent);
  initMetadataForCompanion(FetchOptions$Companion);
  initMetadataForClass(FetchOptions, 'FetchOptions');
  initMetadataForObject(Js, 'Js');
  initMetadataForClass(JsClientEngineConfig, 'JsClientEngineConfig', JsClientEngineConfig, HttpClientEngineConfig);
  initMetadataForClass(JsClientEngine$createWebSocket$headers_capturingHack$1);
  initMetadataForCoroutine(JsClientEngine$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(JsClientEngine$$createWebSocketCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(JsClientEngine$$executeWebSocketRequestCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsClientEngine, 'JsClientEngine', VOID, HttpClientEngineBase, VOID, [1, 2]);
  initMetadataForClass(sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForLambda(channelFromStream$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForLambda(JsWebSocketSession$JsWebSocketSession$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(JsWebSocketSession, 'JsWebSocketSession', VOID, VOID, [DefaultWebSocketSession], [0, 1]);
  initMetadataForLambda(getBodyBytes$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine($toRawCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($getBodyBytesCOROUTINE$, CoroutineImpl);
  initMetadataForClass(engines$Node, 'Node');
  initMetadataForClass(engines$iterator$1);
  initMetadataForObject(engines, 'engines');
  initMetadataForClass(EngineEntry, 'EngineEntry');
  initMetadataForClass(ProxyConfig, 'ProxyConfig', ProxyConfig$ProxyConfig_init_$Create$);
  initMetadataForObject(ProxyBuilder, 'ProxyBuilder');
  initMetadataForClass(ConnectTimeoutException, 'ConnectTimeoutException', VOID, IOException);
  initMetadataForClass(InterruptedIOException, 'InterruptedIOException', VOID, IOException);
  initMetadataForClass(SocketTimeoutException, 'SocketTimeoutException', VOID, InterruptedIOException);
  //endregion
  function HttpClient$HttpClient_init_$Init$(engine, userConfig, manageEngine, $this) {
    HttpClient.call($this, engine, userConfig);
    $this.u3a_1 = manageEngine;
    if ($this.u3a_1) {
      if (engine instanceof HttpClientEngineBase) {
        engine.i3b_1.atomicfu$incrementAndGet();
      }
      ensureNotNull($this.x3a_1.d9(Job$Key$instance)).p1b(HttpClient$HttpClient$_init_$lambda_3ne4h3(engine));
    }
    return $this;
  }
  function HttpClient$HttpClient_init_$Create$(engine, userConfig, manageEngine) {
    return HttpClient$HttpClient_init_$Init$(engine, userConfig, manageEngine, objectCreate(protoOf(HttpClient)));
  }
  function HttpClient$HttpClient$_init_$lambda_3ne4h3($engine) {
    return function (cause) {
      var tmp;
      if (!($engine instanceof HttpClientEngineBase)) {
        tmp = true;
      } else {
        tmp = $engine.i3b_1.atomicfu$decrementAndGet() <= 0;
      }
      var shouldClose = tmp;
      if (shouldClose) {
        if (cause == null) {
          $engine.g4();
        } else {
          var tmp0_elvis_lhs = cause instanceof CancellationException ? cause : null;
          cancel($engine, tmp0_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$('Client scope is canceled', cause) : tmp0_elvis_lhs);
        }
      }
      return Unit$instance;
    };
  }
  function HttpClient$HttpClient$slambda(this$0, resultContinuation) {
    this.t3b_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClient$HttpClient$slambda).w3b = function ($this$intercept, call, $completion) {
    return this.x3b($this$intercept, call, $completion).y8();
  };
  protoOf(HttpClient$HttpClient$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpClient$HttpClient$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            if (!(this.v3b_1 instanceof HttpClientCall)) {
              var message = 'Error: HttpClientCall expected, but found ' + toString(this.v3b_1) + '(' + toString(getKClassFromExpression(this.v3b_1)) + ').';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }

            this.q8_1 = 1;
            suspendResult = this.t3b_1.b3b_1.m2e(Unit$instance, this.v3b_1.d3c(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var response = suspendResult;
            this.v3b_1.e3c(response);
            this.q8_1 = 2;
            suspendResult = this.u3b_1.r2d(this.v3b_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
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
  protoOf(HttpClient$HttpClient$slambda).x3b = function ($this$intercept, call, completion) {
    var i = new HttpClient$HttpClient$slambda(this.t3b_1, completion);
    i.u3b_1 = $this$intercept;
    i.v3b_1 = call;
    return i;
  };
  function HttpClient$HttpClient$slambda_0(this$0, resultContinuation) {
    var i = new HttpClient$HttpClient$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, call, $completion) {
      return i.w3b($this$intercept, call, $completion);
    }, 2);
  }
  function HttpClient$HttpClient$lambda($this$install) {
    defaultTransformers($this$install);
    return Unit$instance;
  }
  function HttpClient$HttpClient$slambda_1(this$0, resultContinuation) {
    this.n3c_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClient$HttpClient$slambda_1).r3c = function ($this$intercept, it, $completion) {
    return this.s3c($this$intercept, it, $completion).y8();
  };
  protoOf(HttpClient$HttpClient$slambda_1).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r3c(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpClient$HttpClient$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.o3c_1.s2d(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q3c_1 = suspendResult;
            this.r8_1 = 3;
            this.q8_1 = 4;
            continue $sm;
          case 2:
            this.r8_1 = 3;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              this.n3c_1.e3b_1.z2v(get_HttpResponseReceiveFailed(), new HttpResponseReceiveFail(this.o3c_1.n2e_1.d3c(), cause));
              throw cause;
            } else {
              throw this.t8_1;
            }

          case 3:
            throw this.t8_1;
          case 4:
            this.r8_1 = 3;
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
  protoOf(HttpClient$HttpClient$slambda_1).s3c = function ($this$intercept, it, completion) {
    var i = new HttpClient$HttpClient$slambda_1(this.n3c_1, completion);
    i.o3c_1 = $this$intercept;
    i.p3c_1 = it;
    return i;
  };
  function HttpClient$HttpClient$slambda_2(this$0, resultContinuation) {
    var i = new HttpClient$HttpClient$slambda_1(this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.r3c($this$intercept, it, $completion);
    }, 2);
  }
  function HttpClient$$executeCOROUTINE$(_this__u8e3s4, builder, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b3d_1 = _this__u8e3s4;
    this.c3d_1 = builder;
  }
  protoOf(HttpClient$$executeCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.b3d_1.e3b_1.z2v(get_HttpRequestCreated(), this.c3d_1);
            this.q8_1 = 1;
            suspendResult = this.b3d_1.y3a_1.m2e(this.c3d_1, this.c3d_1.g3d_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult instanceof HttpClientCall ? suspendResult : THROW_CCE();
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
  function HttpClient(engine, userConfig) {
    userConfig = userConfig === VOID ? new HttpClientConfig() : userConfig;
    this.s3a_1 = engine;
    this.t3a_1 = userConfig;
    this.u3a_1 = false;
    this.v3a_1 = atomic$boolean$1(false);
    this.w3a_1 = Job(this.s3a_1.n1a().d9(Job$Key$instance));
    this.x3a_1 = this.s3a_1.n1a().lh(this.w3a_1);
    this.y3a_1 = new HttpRequestPipeline();
    this.z3a_1 = new HttpResponsePipeline();
    this.a3b_1 = new HttpSendPipeline();
    this.b3b_1 = new HttpReceivePipeline();
    this.c3b_1 = AttributesJsFn(true);
    this.d3b_1 = this.s3a_1.j3d();
    this.e3b_1 = new Events();
    this.f3b_1 = new HttpClientConfig();
    this.s3a_1.k3d(this);
    var tmp = HttpSendPipeline$Phases$getInstance().p3d_1;
    this.a3b_1.r2e(tmp, HttpClient$HttpClient$slambda_0(this, null));
    // Inline function 'kotlin.with' call
    var $this$with = this.t3a_1;
    this.f3b_1.y3d(get_HttpRequestLifecycle());
    this.f3b_1.y3d(get_BodyProgress());
    this.f3b_1.y3d(get_SaveBody());
    if ($this$with.v3d_1) {
      this.f3b_1.z3d('DefaultTransformers', HttpClient$HttpClient$lambda);
    }
    this.f3b_1.y3d(HttpSend$Plugin$getInstance());
    this.f3b_1.y3d(get_HttpCallValidator());
    if ($this$with.u3d_1) {
      this.f3b_1.y3d(get_HttpRedirect());
    }
    this.f3b_1.a3e($this$with);
    if ($this$with.v3d_1) {
      this.f3b_1.y3d(get_HttpPlainText());
    }
    addDefaultResponseValidation(this.f3b_1);
    this.f3b_1.k3d(this);
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().b3e_1;
    this.z3a_1.r2e(tmp_0, HttpClient$HttpClient$slambda_2(this, null));
  }
  protoOf(HttpClient).n1a = function () {
    return this.x3a_1;
  };
  protoOf(HttpClient).g3e = function (builder, $completion) {
    return (new HttpClient$$executeCOROUTINE$(this, builder, $completion)).y8();
  };
  protoOf(HttpClient).g4 = function () {
    var success = this.v3a_1.atomicfu$compareAndSet(false, true);
    if (!success)
      return Unit$instance;
    var installedFeatures = this.c3b_1.p28(get_PLUGIN_INSTALLED_LIST());
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = installedFeatures.w28().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var plugin = installedFeatures.p28(element instanceof AttributeKey ? element : THROW_CCE());
      if (isInterface(plugin, AutoCloseable)) {
        plugin.g4();
      }
    }
    this.w3a_1.f1h();
  };
  protoOf(HttpClient).toString = function () {
    return 'HttpClient[' + toString(this.s3a_1) + ']';
  };
  function HttpClient_0(engineFactory, block) {
    var tmp;
    if (block === VOID) {
      tmp = HttpClient$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    // Inline function 'kotlin.apply' call
    var this_0 = new HttpClientConfig();
    block(this_0);
    var config = this_0;
    var engine = engineFactory.h3e(config.t3d_1);
    return HttpClient$HttpClient_init_$Create$(engine, config, true);
  }
  function HttpClient$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$installPlugin($this, plugin) {
    if ($this.q3d_1.q2(plugin.m1()))
      return Unit$instance;
    var tmp0 = $this.q3d_1;
    var tmp2 = plugin.m1();
    // Inline function 'kotlin.collections.set' call
    var value = HttpClientConfig$HttpClientConfig$installPlugin$lambda(plugin);
    tmp0.z2(tmp2, value);
  }
  function HttpClientConfig$HttpClientConfig$engineConfig$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$HttpClientConfig$engine$lambda($oldConfig, $block) {
    return function (_this__u8e3s4) {
      $oldConfig(_this__u8e3s4);
      $block(_this__u8e3s4);
      return Unit$instance;
    };
  }
  function HttpClientConfig$HttpClientConfig$install$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$HttpClientConfig$install$lambda_0($previousConfigBlock, $configure) {
    return function (_this__u8e3s4) {
      var tmp0_safe_receiver = $previousConfigBlock;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(_this__u8e3s4);
      $configure(!(_this__u8e3s4 == null) ? _this__u8e3s4 : THROW_CCE());
      return Unit$instance;
    };
  }
  function HttpClientConfig$HttpClientConfig$installPlugin$lambda$lambda() {
    return AttributesJsFn(true);
  }
  function HttpClientConfig$HttpClientConfig$installPlugin$lambda($plugin) {
    return function (scope) {
      var tmp = get_PLUGIN_INSTALLED_LIST();
      var attributes = scope.c3b_1.v28(tmp, HttpClientConfig$HttpClientConfig$installPlugin$lambda$lambda);
      var config = ensureNotNull(scope.f3b_1.r3d_1.s2($plugin.m1()));
      var pluginData = $plugin.i3e(config);
      $plugin.j3e(pluginData, scope);
      attributes.s28($plugin.m1(), pluginData);
      return Unit$instance;
    };
  }
  function HttpClientConfig() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.q3d_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.r3d_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.s3d_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.t3d_1 = HttpClientConfig$HttpClientConfig$engineConfig$lambda;
    this.u3d_1 = true;
    this.v3d_1 = true;
    this.w3d_1 = false;
    this.x3d_1 = PlatformUtils$getInstance().u2a_1;
  }
  protoOf(HttpClientConfig).k3e = function (block) {
    var oldConfig = this.t3d_1;
    this.t3d_1 = HttpClientConfig$HttpClientConfig$engine$lambda(oldConfig, block);
  };
  protoOf(HttpClientConfig).l3e = function (plugin, configure) {
    var previousConfigBlock = this.r3d_1.s2(plugin.m1());
    var tmp0 = this.r3d_1;
    var tmp2 = plugin.m1();
    // Inline function 'kotlin.collections.set' call
    var value = HttpClientConfig$HttpClientConfig$install$lambda_0(previousConfigBlock, configure);
    tmp0.z2(tmp2, value);
    HttpClientConfig$installPlugin(this, plugin);
  };
  protoOf(HttpClientConfig).y3d = function (plugin, configure, $super) {
    var tmp;
    if (configure === VOID) {
      tmp = HttpClientConfig$HttpClientConfig$install$lambda;
    } else {
      tmp = configure;
    }
    configure = tmp;
    var tmp_0;
    if ($super === VOID) {
      this.l3e(plugin, configure);
      tmp_0 = Unit$instance;
    } else {
      tmp_0 = $super.l3e.call(this, plugin, configure);
    }
    return tmp_0;
  };
  protoOf(HttpClientConfig).z3d = function (key, block) {
    // Inline function 'kotlin.collections.set' call
    this.s3d_1.z2(key, block);
  };
  protoOf(HttpClientConfig).k3d = function (client) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.q3d_1.u2().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.apply' call
      element(client);
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = this.s3d_1.u2().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.apply' call
      element_0(client);
    }
  };
  protoOf(HttpClientConfig).a3e = function (other) {
    this.u3d_1 = other.u3d_1;
    this.v3d_1 = other.v3d_1;
    this.w3d_1 = other.w3d_1;
    var tmp0 = this.q3d_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map = other.q3d_1;
    tmp0.b3(map);
    var tmp0_0 = this.r3d_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map_0 = other.r3d_1;
    tmp0_0.b3(map_0);
    var tmp0_1 = this.s3d_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map_1 = other.s3d_1;
    tmp0_1.b3(map_1);
  };
  function replaceResponse(_this__u8e3s4, headers, content) {
    headers = headers === VOID ? _this__u8e3s4.d3c().b2o() : headers;
    return new DelegatedCall(_this__u8e3s4.y3b_1, _this__u8e3s4, content, headers);
  }
  function resolveOrigin(_this__u8e3s4) {
    var $this = _this__u8e3s4;
    $l$1: do {
      $l$0: do {
        var tmp;
        if ($this instanceof DelegatedResponse) {
          $this = $this.n3e_1;
          continue $l$0;
        } else {
          tmp = $this;
        }
        return tmp;
      }
       while (false);
    }
     while (true);
  }
  var DelegatedCall$static_init_state;
  function DelegatedCall$static_init() {
    var state = DelegatedCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DelegatedCall);
    }
    DelegatedCall$static_init_state = 0;
    try {
      HttpClientCall$static_init();
    } catch ($p) {
      var reason = $p;
      DelegatedCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DelegatedCall(client, originCall, responseContent, responseHeaders) {
    responseHeaders = responseHeaders === VOID ? originCall.d3c().b2o() : responseHeaders;
    DelegatedCall$static_init();
    HttpClientCall.call(this, client);
    this.a3c_1 = new DelegatedRequest(this, originCall.r3e());
    this.b3c_1 = new DelegatedResponse(this, originCall.d3c(), responseContent, responseHeaders);
  }
  function DelegatedResponse(call, origin, content, headers) {
    headers = headers === VOID ? origin.b2o() : headers;
    HttpResponse.call(this);
    this.m3e_1 = call;
    this.n3e_1 = origin;
    this.o3e_1 = content;
    this.p3e_1 = headers;
    this.q3e_1 = this.n3e_1.n1a();
  }
  protoOf(DelegatedResponse).w3e = function () {
    return this.m3e_1;
  };
  protoOf(DelegatedResponse).b2o = function () {
    return this.p3e_1;
  };
  protoOf(DelegatedResponse).x3e = function () {
    return this.o3e_1(this.n3e_1);
  };
  protoOf(DelegatedResponse).n1a = function () {
    return this.q3e_1;
  };
  protoOf(DelegatedResponse).y3e = function () {
    return this.n3e_1.y3e();
  };
  protoOf(DelegatedResponse).z3e = function () {
    return this.n3e_1.z3e();
  };
  protoOf(DelegatedResponse).a3f = function () {
    return this.n3e_1.a3f();
  };
  protoOf(DelegatedResponse).b3f = function () {
    return this.n3e_1.b3f();
  };
  function DelegatedRequest(call, origin) {
    this.c3f_1 = origin;
    this.d3f_1 = call;
  }
  protoOf(DelegatedRequest).w3e = function () {
    return this.d3f_1;
  };
  protoOf(DelegatedRequest).n1a = function () {
    return this.c3f_1.n1a();
  };
  protoOf(DelegatedRequest).e3f = function () {
    return this.c3f_1.e3f();
  };
  protoOf(DelegatedRequest).f3f = function () {
    return this.c3f_1.f3f();
  };
  protoOf(DelegatedRequest).s3e = function () {
    return this.c3f_1.s3e();
  };
  protoOf(DelegatedRequest).g3f = function () {
    return this.c3f_1.g3f();
  };
  protoOf(DelegatedRequest).b2o = function () {
    return this.c3f_1.b2o();
  };
  var HttpClientCall$Companion$instance;
  function HttpClientCall$Companion$getInstance() {
    HttpClientCall$static_init();
    return HttpClientCall$Companion$instance;
  }
  var HttpClientCall$static_init_state;
  function HttpClientCall$static_init() {
    var state = HttpClientCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpClientCall);
    }
    HttpClientCall$static_init_state = 0;
    try {
      if (HttpClientCall$Companion$instance == null)
        new HttpClientCall$Companion();
    } catch ($p) {
      var reason = $p;
      HttpClientCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientCall$HttpClientCall_init_$Init$(client, requestData, responseData, $this) {
    HttpClientCall$static_init();
    HttpClientCall.call($this, client);
    $this.a3c_1 = new DefaultHttpRequest($this, requestData);
    $this.b3c_1 = new DefaultHttpResponse($this, responseData);
    $this.s3e().u28(HttpClientCall$Companion$getInstance().h3f_1);
    var tmp = responseData.m3f_1;
    if (!isInterface(tmp, ByteReadChannel)) {
      $this.s3e().s28(HttpClientCall$Companion$getInstance().h3f_1, responseData.m3f_1);
    }
    return $this;
  }
  function HttpClientCall$HttpClientCall_init_$Create$(client, requestData, responseData) {
    return HttpClientCall$HttpClientCall_init_$Init$(client, requestData, responseData, objectCreate(protoOf(HttpClientCall)));
  }
  function HttpClientCall$Companion() {
    HttpClientCall$Companion$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'CustomResponse';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = PrimitiveClasses$getInstance().mb();
    var tmp_0 = !(null == null);
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(PrimitiveClasses$getInstance().mb(), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.h3f_1 = new AttributeKey(name, tmp$ret$1);
  }
  function HttpClientCall$$bodyNullableCOROUTINE$(_this__u8e3s4, info, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x3f_1 = _this__u8e3s4;
    this.y3f_1 = info;
  }
  protoOf(HttpClientCall$$bodyNullableCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            this.r8_1 = 4;
            if (instanceOf(this.x3f_1.d3c(), this.y3f_1.e2f_1))
              return this.x3f_1.d3c();
            if (!this.x3f_1.t3e() && !get_isSaved(this.x3f_1.d3c()) && !this.x3f_1.z3b_1.atomicfu$compareAndSet(false, true)) {
              throw new DoubleReceiveException(this.x3f_1);
            }

            var tmp0_elvis_lhs = this.x3f_1.s3e().q28(HttpClientCall$Companion$getInstance().h3f_1);
            if (tmp0_elvis_lhs == null) {
              this.q8_1 = 1;
              suspendResult = this.x3f_1.u3e(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z3f_1 = tmp0_elvis_lhs;
              this.q8_1 = 2;
              continue $sm;
            }

          case 1:
            this.z3f_1 = suspendResult;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            var responseData = this.z3f_1;
            var subject = new HttpResponseContainer(this.y3f_1, responseData);
            this.q8_1 = 3;
            suspendResult = this.x3f_1.y3b_1.z3a_1.m2e(this.x3f_1, subject, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var this_0 = suspendResult.b3g_1;
            var tmp_0;
            if (!equals(this_0, NullBody$instance)) {
              tmp_0 = this_0;
            } else {
              tmp_0 = null;
            }

            var result = tmp_0;
            if (!(result == null) && !instanceOf(result, this.y3f_1.e2f_1)) {
              var from = getKClassFromExpression(result);
              var to = this.y3f_1.e2f_1;
              throw new NoTransformationFoundException(this.x3f_1.d3c(), from, to);
            }

            return result;
          case 4:
            this.r8_1 = 5;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              cancel_0(this.x3f_1.d3c(), 'Receive failed', cause);
              throw cause;
            } else {
              throw this.t8_1;
            }

          case 5:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 5) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  function HttpClientCall(client) {
    HttpClientCall$Companion$getInstance();
    HttpClientCall$static_init();
    this.y3b_1 = client;
    this.z3b_1 = atomic$boolean$1(false);
    this.c3c_1 = false;
  }
  protoOf(HttpClientCall).n1a = function () {
    return this.d3c().n1a();
  };
  protoOf(HttpClientCall).s3e = function () {
    return this.r3e().s3e();
  };
  protoOf(HttpClientCall).r3e = function () {
    var tmp = this.a3c_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('request');
    }
  };
  protoOf(HttpClientCall).d3c = function () {
    var tmp = this.b3c_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('response');
    }
  };
  protoOf(HttpClientCall).t3e = function () {
    return this.c3c_1;
  };
  protoOf(HttpClientCall).u3e = function ($completion) {
    return this.d3c().x3e();
  };
  protoOf(HttpClientCall).v3e = function (info, $completion) {
    return (new HttpClientCall$$bodyNullableCOROUTINE$(this, info, $completion)).y8();
  };
  protoOf(HttpClientCall).toString = function () {
    return 'HttpClientCall[' + this.r3e().f3f().toString() + ', ' + this.d3c().y3e().toString() + ']';
  };
  protoOf(HttpClientCall).e3c = function (response) {
    this.b3c_1 = response;
  };
  function DoubleReceiveException(call) {
    IllegalStateException$IllegalStateException_init_$Init$(this);
    captureStack(this, DoubleReceiveException);
    this.c3g_1 = 'Response already received: ' + call.toString();
    delete this.message;
  }
  protoOf(DoubleReceiveException).e = function () {
    return this.c3g_1;
  };
  function NoTransformationFoundException(response, from, to) {
    UnsupportedOperationException$UnsupportedOperationException_init_$Init$(this);
    captureStack(this, NoTransformationFoundException);
    this.d3g_1 = trimIndent("\n        Expected response body of the type '" + toString(to) + "' but was '" + toString(from) + "'\n        In response from `" + get_request(response).f3f().toString() + '`\n        Response status `' + response.y3e().toString() + '`\n        Response header `ContentType: ' + response.b2o().qd('Content-Type') + '` \n        Request header `Accept: ' + get_request(response).b2o().qd('Accept') + '`\n        \n        You can read how to resolve NoTransformationFoundException at FAQ: \n        https://ktor.io/docs/faq.html#no-transformation-found-exception\n    ');
    delete this.message;
  }
  protoOf(NoTransformationFoundException).e = function () {
    return this.d3g_1;
  };
  function save(_this__u8e3s4, $completion) {
    return (new $saveCOROUTINE$(_this__u8e3s4, $completion)).y8();
  }
  function SavedHttpResponse(call, body, origin) {
    HttpResponse.call(this);
    this.n3g_1 = call;
    this.o3g_1 = body;
    this.p3g_1 = origin.y3e();
    this.q3g_1 = origin.z3e();
    this.r3g_1 = origin.a3f();
    this.s3g_1 = origin.b3f();
    this.t3g_1 = origin.b2o();
    this.u3g_1 = origin.n1a();
  }
  protoOf(SavedHttpResponse).w3e = function () {
    return this.n3g_1;
  };
  protoOf(SavedHttpResponse).y3e = function () {
    return this.p3g_1;
  };
  protoOf(SavedHttpResponse).z3e = function () {
    return this.q3g_1;
  };
  protoOf(SavedHttpResponse).a3f = function () {
    return this.r3g_1;
  };
  protoOf(SavedHttpResponse).b3f = function () {
    return this.s3g_1;
  };
  protoOf(SavedHttpResponse).b2o = function () {
    return this.t3g_1;
  };
  protoOf(SavedHttpResponse).n1a = function () {
    return this.u3g_1;
  };
  protoOf(SavedHttpResponse).x3e = function () {
    return ByteReadChannel_0(this.o3g_1);
  };
  var SavedHttpCall$static_init_state;
  function SavedHttpCall$static_init() {
    var state = SavedHttpCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SavedHttpCall);
    }
    SavedHttpCall$static_init_state = 0;
    try {
      HttpClientCall$static_init();
    } catch ($p) {
      var reason = $p;
      SavedHttpCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SavedHttpCall(client, request, response, responseBody) {
    SavedHttpCall$static_init();
    HttpClientCall.call(this, client);
    this.a3h_1 = responseBody;
    this.a3c_1 = new SavedHttpRequest(this, request);
    this.b3c_1 = new SavedHttpResponse(this, this.a3h_1, response);
    checkContentLength(contentLength(response), fromInt(this.a3h_1.length), request.e3f());
    this.b3h_1 = true;
  }
  protoOf(SavedHttpCall).t3e = function () {
    return this.b3h_1;
  };
  function SavedHttpRequest(call, origin) {
    this.c3h_1 = origin;
    this.d3h_1 = call;
  }
  protoOf(SavedHttpRequest).w3e = function () {
    return this.d3h_1;
  };
  protoOf(SavedHttpRequest).n1a = function () {
    return this.c3h_1.n1a();
  };
  protoOf(SavedHttpRequest).e3f = function () {
    return this.c3h_1.e3f();
  };
  protoOf(SavedHttpRequest).f3f = function () {
    return this.c3h_1.f3f();
  };
  protoOf(SavedHttpRequest).s3e = function () {
    return this.c3h_1.s3e();
  };
  protoOf(SavedHttpRequest).g3f = function () {
    return this.c3h_1.g3f();
  };
  protoOf(SavedHttpRequest).b2o = function () {
    return this.c3h_1.b2o();
  };
  function $saveCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m3g_1 = _this__u8e3s4;
  }
  protoOf($saveCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            if (this.m3g_1 instanceof SavedHttpCall)
              return this.m3g_1;
            this.q8_1 = 1;
            suspendResult = readBuffer(this.m3g_1.d3c().x3e(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            var responseBody = readByteArray(ARGUMENT);
            return new SavedHttpCall(this.m3g_1.y3b_1, this.m3g_1.r3e(), this.m3g_1.d3c(), responseBody);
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
  function UnsupportedContentTypeException(content) {
    IllegalStateException$IllegalStateException_init_$Init$_0('Failed to write body: ' + toString(getKClassFromExpression(content)), this);
    captureStack(this, UnsupportedContentTypeException);
  }
  function ProgressListener() {
  }
  function ObservableContent$getContent($this, delegate) {
    var tmp;
    if (delegate instanceof OutgoingContent$ContentWrapper) {
      tmp = ObservableContent$getContent($this, delegate.s2v());
    } else {
      if (delegate instanceof OutgoingContent$ByteArrayContent) {
        tmp = ByteReadChannel_0(delegate.o2t());
      } else {
        if (delegate instanceof OutgoingContent$ProtocolUpgrade) {
          throw new UnsupportedContentTypeException(delegate);
        } else {
          if (delegate instanceof OutgoingContent$NoContent) {
            tmp = ByteReadChannel$Companion$getInstance().t1z_1;
          } else {
            if (delegate instanceof OutgoingContent$ReadChannelContent) {
              tmp = delegate.m2v();
            } else {
              if (delegate instanceof OutgoingContent$WriteChannelContent) {
                tmp = writer(GlobalScope$instance, $this.h3h_1, true, ObservableContent$ObservableContent$getContent$slambda_0(delegate, null)).p1z_1;
              } else {
                noWhenBranchMatchedException();
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function ObservableContent$ObservableContent$getContent$slambda($delegate, resultContinuation) {
    this.r3h_1 = $delegate;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ObservableContent$ObservableContent$getContent$slambda).p30 = function ($this$writer, $completion) {
    return this.q30($this$writer, $completion).y8();
  };
  protoOf(ObservableContent$ObservableContent$getContent$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p30(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ObservableContent$ObservableContent$getContent$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.r3h_1.o2v(this.s3h_1.k25_1, this);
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
  protoOf(ObservableContent$ObservableContent$getContent$slambda).q30 = function ($this$writer, completion) {
    var i = new ObservableContent$ObservableContent$getContent$slambda(this.r3h_1, completion);
    i.s3h_1 = $this$writer;
    return i;
  };
  function ObservableContent$ObservableContent$getContent$slambda_0($delegate, resultContinuation) {
    var i = new ObservableContent$ObservableContent$getContent$slambda($delegate, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.p30($this$writer, $completion);
    }, 1);
  }
  function ObservableContent(delegate, callContext, listener) {
    OutgoingContent$ReadChannelContent.call(this);
    this.g3h_1 = delegate;
    this.h3h_1 = callContext;
    this.i3h_1 = listener;
  }
  protoOf(ObservableContent).m2t = function () {
    return this.g3h_1.m2t();
  };
  protoOf(ObservableContent).n2t = function () {
    return this.g3h_1.n2t();
  };
  protoOf(ObservableContent).b2o = function () {
    return this.g3h_1.b2o();
  };
  protoOf(ObservableContent).m2v = function () {
    return observable(ObservableContent$getContent(this, this.g3h_1), this.h3h_1, this.n2t(), this.i3h_1);
  };
  function get_CALL_COROUTINE() {
    _init_properties_HttpClientEngine_kt__h91z5h();
    return CALL_COROUTINE;
  }
  var CALL_COROUTINE;
  function get_CLIENT_CONFIG() {
    _init_properties_HttpClientEngine_kt__h91z5h();
    return CLIENT_CONFIG;
  }
  var CLIENT_CONFIG;
  function HttpClientEngine$install$slambda$HttpClientEngine$install$slambda$lambda($client, $response) {
    return function (it) {
      if (!(it == null)) {
        $client.e3b_1.z2v(get_HttpResponseCancelled(), $response);
      }
      return Unit$instance;
    };
  }
  function HttpClientEngine$_get_closed__camai6($this) {
    var tmp0_safe_receiver = $this.n1a().d9(Job$Key$instance);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1a();
    return !(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs);
  }
  function HttpClientEngine$executeWithinCallContext($this, requestData, $completion) {
    return (new HttpClientEngine$$executeWithinCallContextCOROUTINE$($this, requestData, $completion)).y8();
  }
  function HttpClientEngine$checkExtensions($this, requestData) {
    var _iterator__ex2g4s = requestData.j3i_1.t();
    while (_iterator__ex2g4s.u()) {
      var requestedExtension = _iterator__ex2g4s.v();
      // Inline function 'kotlin.require' call
      if (!$this.k3i().j2(requestedExtension)) {
        var message = "Engine doesn't support " + toString(requestedExtension);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  function HttpClientEngine$HttpClientEngine$install$slambda($client, this$0, resultContinuation) {
    this.t3i_1 = $client;
    this.u3i_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).w3b = function ($this$intercept, content, $completion) {
    return this.x3b($this$intercept, content, $completion).y8();
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            var this_0 = new HttpRequestBuilder();
            this_0.y3i(this.v3i_1.n2e_1);
            var body = this.w3i_1;
            if (body == null) {
              this_0.g3d_1 = NullBody$instance;
              var tmp_0 = PrimitiveClasses$getInstance().mb();
              var tmp_1 = !(null == null);
              var tmp_2;
              try {
                tmp_2 = createKType(PrimitiveClasses$getInstance().mb(), arrayOf([]), false);
              } catch ($p) {
                var tmp_3;
                if ($p instanceof Error) {
                  var _unused_var__etf5q3 = $p;
                  tmp_3 = null;
                } else {
                  throw $p;
                }
                tmp_2 = tmp_3;
              }
              this_0.z3i(new TypeInfo(tmp_0, tmp_1, tmp_2));
            } else {
              if (body instanceof OutgoingContent) {
                this_0.g3d_1 = body;
                this_0.z3i(null);
              } else {
                this_0.g3d_1 = body;
                var tmp_4 = PrimitiveClasses$getInstance().mb();
                var tmp_5 = !(null == null);
                var tmp_6;
                try {
                  tmp_6 = createKType(PrimitiveClasses$getInstance().mb(), arrayOf([]), false);
                } catch ($p_0) {
                  var tmp_7;
                  if ($p_0 instanceof Error) {
                    var _unused_var__etf5q3_0 = $p_0;
                    tmp_7 = null;
                  } else {
                    throw $p_0;
                  }
                  tmp_6 = tmp_7;
                }
                this_0.z3i(new TypeInfo(tmp_4, tmp_5, tmp_6));
              }
            }

            var builder = this_0;
            this.t3i_1.e3b_1.z2v(get_HttpRequestIsReadyForSending(), builder);
            var this_1 = builder.t2j();
            this_1.i3i_1.s28(get_CLIENT_CONFIG(), this.t3i_1.f3b_1);
            this.x3i_1 = this_1;
            validateHeaders(this.x3i_1);
            HttpClientEngine$checkExtensions(this.u3i_1, this.x3i_1);
            this.q8_1 = 1;
            suspendResult = HttpClientEngine$executeWithinCallContext(this.u3i_1, this.x3i_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var responseData = suspendResult;
            var call = HttpClientCall$HttpClientCall_init_$Create$(this.t3i_1, this.x3i_1, responseData);
            var response = call.d3c();
            this.t3i_1.e3b_1.z2v(get_HttpResponseReceived(), response);
            get_job(response.n1a()).p1b(HttpClientEngine$install$slambda$HttpClientEngine$install$slambda$lambda(this.t3i_1, response));
            this.q8_1 = 2;
            suspendResult = this.v3i_1.r2d(call, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.t8_1;
        }
      } catch ($p_1) {
        var e = $p_1;
        if (this.r8_1 === 3) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).x3b = function ($this$intercept, content, completion) {
    var i = new HttpClientEngine$HttpClientEngine$install$slambda(this.t3i_1, this.u3i_1, completion);
    i.v3i_1 = $this$intercept;
    i.w3i_1 = content;
    return i;
  };
  function HttpClientEngine$HttpClientEngine$install$slambda_0($client, this$0, resultContinuation) {
    var i = new HttpClientEngine$HttpClientEngine$install$slambda($client, this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.w3b($this$intercept, content, $completion);
    }, 2);
  }
  function HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this$0, $requestData, resultContinuation) {
    this.i3j_1 = this$0;
    this.j3j_1 = $requestData;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).l3j = function ($this$async, $completion) {
    return this.p26($this$async, $completion).y8();
  };
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l3j(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            if (HttpClientEngine$_get_closed__camai6(this.i3j_1)) {
              throw new ClientEngineClosedException();
            }

            this.q8_1 = 1;
            suspendResult = this.i3j_1.m3j(this.j3j_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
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
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).p26 = function ($this$async, completion) {
    var i = new HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this.i3j_1, this.j3j_1, completion);
    i.k3j_1 = $this$async;
    return i;
  };
  function HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda_0(this$0, $requestData, resultContinuation) {
    var i = new HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this$0, $requestData, resultContinuation);
    return constructCallableReference(function ($this$async, $completion) {
      return i.l3j($this$async, $completion);
    }, 1);
  }
  function HttpClientEngine$$executeWithinCallContextCOROUTINE$(_this__u8e3s4, requestData, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b3i_1 = _this__u8e3s4;
    this.c3i_1 = requestData;
  }
  protoOf(HttpClientEngine$$executeWithinCallContextCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = createCallContext(this.b3i_1, this.c3i_1.h3i_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var callContext = suspendResult;
            var context = callContext.lh(new KtorCallContextElement(callContext));
            this.q8_1 = 2;
            suspendResult = async(this.b3i_1, context, VOID, HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda_0(this.b3i_1, this.c3i_1, null)).z1c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult;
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
  function HttpClientEngine() {
  }
  function validateHeaders(request) {
    _init_properties_HttpClientEngine_kt__h91z5h();
    var requestHeaders = request.f3i_1;
    var tmp0 = requestHeaders.d2b();
    var tmp2_filter_this = HttpHeaders$getInstance();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (tmp2_filter_this.w2n(element)) {
        destination.c1(element);
      }
    }
    var unsafeRequestHeaders = destination;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!unsafeRequestHeaders.r()) {
      throw new UnsafeHeaderException(toString(unsafeRequestHeaders));
    }
  }
  function createCallContext(_this__u8e3s4, parentJob, $completion) {
    var callJob = Job(parentJob);
    var callContext = _this__u8e3s4.n1a().lh(callJob).lh(get_CALL_COROUTINE());
    $l$block: {
      // Inline function 'io.ktor.client.engine.attachToUserJob' call
      // Inline function 'kotlinx.coroutines.currentCoroutineContext' call
      // Inline function 'kotlin.js.getCoroutineContext' call
      var tmp0_elvis_lhs = $completion.w8().d9(Job$Key$instance);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        break $l$block;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var userJob = tmp;
      var cleanupHandler = userJob.r1b(true, VOID, createCallContext$lambda(callJob));
      callJob.p1b(createCallContext$lambda_0(cleanupHandler));
    }
    return callContext;
  }
  function createCallContext$lambda($callJob) {
    return function (cause) {
      if (cause == null)
        return Unit$instance;
      var tmp1_elvis_lhs = cause instanceof CancellationException ? cause : null;
      var cancellation = tmp1_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$_0(cause.message) : tmp1_elvis_lhs;
      $callJob.w1b(cancellation);
      return Unit$instance;
    };
  }
  function createCallContext$lambda_0($cleanupHandler) {
    return function (it) {
      $cleanupHandler.y1d();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpClientEngine_kt_5uiebb;
  function _init_properties_HttpClientEngine_kt__h91z5h() {
    var state = properties_initialized_HttpClientEngine_kt_5uiebb;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientEngine_kt_5uiebb = 0;
    try {
      CALL_COROUTINE = new CoroutineName('call-context');
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'client-config';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(HttpClientConfig);
      var tmp_0 = null instanceof HttpClientConfig;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(HttpClientConfig), arrayOf([getStarKTypeProjection()]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      CLIENT_CONFIG = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientEngine_kt_5uiebb = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientEngineBase$HttpClientEngineBase$dispatcher$delegate$lambda(this$0) {
    return function () {
      var tmp0_elvis_lhs = this$0.j3d().o3j_1;
      return tmp0_elvis_lhs == null ? ioDispatcher() : tmp0_elvis_lhs;
    };
  }
  function HttpClientEngineBase$HttpClientEngineBase$_get_dispatcher_$ref_iuggp9() {
    return constructCallableReference(function (p0) {
      return p0.r3j();
    }, 1, 0, 18);
  }
  function HttpClientEngineBase$HttpClientEngineBase$coroutineContext$delegate$lambda(this$0) {
    return function () {
      return SilentSupervisor().lh(this$0.r3j()).lh(new CoroutineName(this$0.g3b_1 + '-context'));
    };
  }
  function HttpClientEngineBase$HttpClientEngineBase$_get_coroutineContext_$ref_8q1m77() {
    return constructCallableReference(function (p0) {
      return p0.n1a();
    }, 1, 0, 19);
  }
  function HttpClientEngineBase(engineName) {
    this.g3b_1 = engineName;
    this.h3b_1 = atomic$boolean$1(false);
    this.i3b_1 = atomic$int$1(0);
    this.j3b_1 = lazy(HttpClientEngineBase$HttpClientEngineBase$dispatcher$delegate$lambda(this));
    this.k3b_1 = lazy(HttpClientEngineBase$HttpClientEngineBase$coroutineContext$delegate$lambda(this));
  }
  protoOf(HttpClientEngineBase).r3j = function () {
    var tmp0 = this.j3b_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('dispatcher', 1, tmp, HttpClientEngineBase$HttpClientEngineBase$_get_dispatcher_$ref_iuggp9(), null);
    return tmp0.n1();
  };
  protoOf(HttpClientEngineBase).n1a = function () {
    var tmp0 = this.k3b_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('coroutineContext', 1, tmp, HttpClientEngineBase$HttpClientEngineBase$_get_coroutineContext_$ref_8q1m77(), null);
    return tmp0.n1();
  };
  protoOf(HttpClientEngineBase).g4 = function () {
    if (!this.h3b_1.atomicfu$compareAndSet(false, true))
      return Unit$instance;
    var tmp = this.n1a().d9(Job$Key$instance);
    var tmp0_elvis_lhs = !(tmp == null) && isInterface(tmp, CompletableJob) ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var requestJob = tmp_0;
    requestJob.f1h();
  };
  function ClientEngineClosedException(cause) {
    cause = cause === VOID ? null : cause;
    IllegalStateException$IllegalStateException_init_$Init$_0('Client already closed', this);
    captureStack(this, ClientEngineClosedException);
    this.s3j_1 = cause;
    delete this.cause;
  }
  protoOf(ClientEngineClosedException).f = function () {
    return this.s3j_1;
  };
  function get_ENGINE_CAPABILITIES_KEY() {
    _init_properties_HttpClientEngineCapability_kt__ifvyst();
    return ENGINE_CAPABILITIES_KEY;
  }
  var ENGINE_CAPABILITIES_KEY;
  var DEFAULT_CAPABILITIES;
  function HttpClientEngineCapability() {
  }
  var properties_initialized_HttpClientEngineCapability_kt_qarzcf;
  function _init_properties_HttpClientEngineCapability_kt__ifvyst() {
    var state = properties_initialized_HttpClientEngineCapability_kt_qarzcf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientEngineCapability_kt_qarzcf = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'EngineCapabilities';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtMutableMap);
      var tmp_0 = !(null == null) && isInterface(null, KtMutableMap);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtMutableMap), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpClientEngineCapability), arrayOf([getStarKTypeProjection()]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().mb(), arrayOf([]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ENGINE_CAPABILITIES_KEY = new AttributeKey(name, tmp$ret$1);
      DEFAULT_CAPABILITIES = setOf(HttpTimeoutCapability$instance);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientEngineCapability_kt_qarzcf = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientEngineConfig() {
    this.n3j_1 = 4;
    this.o3j_1 = null;
    this.p3j_1 = false;
    this.q3j_1 = null;
  }
  function get_KTOR_DEFAULT_USER_AGENT() {
    _init_properties_Utils_kt__jo07cx();
    return KTOR_DEFAULT_USER_AGENT;
  }
  var KTOR_DEFAULT_USER_AGENT;
  function get_DATE_HEADERS() {
    _init_properties_Utils_kt__jo07cx();
    return DATE_HEADERS;
  }
  var DATE_HEADERS;
  var KtorCallContextElement$Companion$instance;
  var KtorCallContextElement$static_init_state;
  function KtorCallContextElement$Companion() {
  }
  function KtorCallContextElement(callContext) {
    this.t3j_1 = callContext;
  }
  protoOf(KtorCallContextElement).m1 = function () {
    return KtorCallContextElement$Companion$instance;
  };
  function callContext($completion) {
    // Inline function 'kotlinx.coroutines.currentCoroutineContext' call
    // Inline function 'kotlin.js.getCoroutineContext' call
    var tmp$ret$0 = $completion.w8();
    return ensureNotNull(tmp$ret$0.d9(KtorCallContextElement$Companion$instance)).t3j_1;
  }
  function mergeHeaders(requestHeaders, content, block) {
    _init_properties_Utils_kt__jo07cx();
    buildHeaders(mergeHeaders$lambda(requestHeaders, content)).i2b(mergeHeaders$lambda_0(block));
    var missingAgent = requestHeaders.qd('User-Agent') == null && content.b2o().qd('User-Agent') == null;
    if (missingAgent && needUserAgent()) {
      block('User-Agent', get_KTOR_DEFAULT_USER_AGENT());
    }
    var tmp0_safe_receiver = content.m2t();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.toString();
    var tmp2_elvis_lhs = tmp1_elvis_lhs == null ? content.b2o().qd('Content-Type') : tmp1_elvis_lhs;
    var type = tmp2_elvis_lhs == null ? requestHeaders.qd('Content-Type') : tmp2_elvis_lhs;
    var tmp3_safe_receiver = content.n2t();
    var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.toString();
    var tmp5_elvis_lhs = tmp4_elvis_lhs == null ? content.b2o().qd('Content-Length') : tmp4_elvis_lhs;
    var length = tmp5_elvis_lhs == null ? requestHeaders.qd('Content-Length') : tmp5_elvis_lhs;
    if (type == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      block('Content-Type', type);
    }
    if (length == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      block('Content-Length', length);
    }
  }
  function needUserAgent() {
    _init_properties_Utils_kt__jo07cx();
    return !PlatformUtils$getInstance().o2a_1;
  }
  function mergeHeaders$lambda($requestHeaders, $content) {
    return function ($this$buildHeaders) {
      $this$buildHeaders.h2b($requestHeaders);
      $this$buildHeaders.h2b($content.b2o());
      return Unit$instance;
    };
  }
  function mergeHeaders$lambda_0($block) {
    return function (key, values) {
      if (equals_0(key, 'Content-Length', true)) {
        return Unit$instance;
      }
      if (equals_0(key, 'Content-Type', true)) {
        return Unit$instance;
      }
      if (get_DATE_HEADERS().u29(key)) {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = values.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          $block(key, element);
        }
      } else {
        var separator = equals_0(key, 'Cookie', true) ? '; ' : ',';
        $block(key, joinToString(values, separator));
      }
      return Unit$instance;
    };
  }
  var properties_initialized_Utils_kt_xvi83j;
  function _init_properties_Utils_kt__jo07cx() {
    var state = properties_initialized_Utils_kt_xvi83j;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Utils_kt_xvi83j = 0;
    try {
      KTOR_DEFAULT_USER_AGENT = 'ktor-client';
      DATE_HEADERS = CaseInsensitiveSet$CaseInsensitiveSet_init_$Create$(listOf(['Date', 'Expires', 'Last-Modified', 'If-Modified-Since', 'If-Unmodified-Since']));
    } catch ($p) {
      var reason = $p;
      properties_initialized_Utils_kt_xvi83j = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_UploadProgressListenerAttributeKey() {
    _init_properties_BodyProgress_kt__s0v569();
    return UploadProgressListenerAttributeKey;
  }
  var UploadProgressListenerAttributeKey;
  function get_DownloadProgressListenerAttributeKey() {
    _init_properties_BodyProgress_kt__s0v569();
    return DownloadProgressListenerAttributeKey;
  }
  var DownloadProgressListenerAttributeKey;
  function get_BodyProgress() {
    _init_properties_BodyProgress_kt__s0v569();
    return BodyProgress;
  }
  var BodyProgress;
  var AfterRenderHook$instance;
  function AfterRenderHook$AfterRenderHook$install$slambda($handler, resultContinuation) {
    this.c3k_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).w3b = function ($this$intercept, content, $completion) {
    return this.x3b($this$intercept, content, $completion).y8();
  };
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            if (!(this.e3k_1 instanceof OutgoingContent))
              return Unit$instance;
            this.q8_1 = 1;
            suspendResult = this.c3k_1(this.d3k_1.n2e_1, this.e3k_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp0_elvis_lhs = suspendResult;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              return Unit$instance;
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            var newContent = tmp_0;
            this.q8_1 = 2;
            suspendResult = this.d3k_1.r2d(newContent, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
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
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).x3b = function ($this$intercept, content, completion) {
    var i = new AfterRenderHook$AfterRenderHook$install$slambda(this.c3k_1, completion);
    i.d3k_1 = $this$intercept;
    i.e3k_1 = content;
    return i;
  };
  function AfterRenderHook$AfterRenderHook$install$slambda_0($handler, resultContinuation) {
    var i = new AfterRenderHook$AfterRenderHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.w3b($this$intercept, content, $completion);
    }, 2);
  }
  function AfterRenderHook() {
  }
  protoOf(AfterRenderHook).f3k = function (client, handler) {
    var observableContentPhase = new PipelinePhase('ObservableContent');
    client.y3a_1.o2e(HttpRequestPipeline$Phases$getInstance().j3k_1, observableContentPhase);
    client.y3a_1.r2e(observableContentPhase, AfterRenderHook$AfterRenderHook$install$slambda_0(handler, null));
  };
  protoOf(AfterRenderHook).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.f3k(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  var AfterReceiveHook$instance;
  function AfterReceiveHook$AfterReceiveHook$install$slambda($handler, resultContinuation) {
    this.u3k_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).x3k = function ($this$intercept, response, $completion) {
    return this.y3k($this$intercept, response, $completion).y8();
  };
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.x3k(tmp_0, tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            this.q8_1 = 1;
            suspendResult = this.u3k_1(this.w3k_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var newResponse = suspendResult;
            if (!(newResponse == null)) {
              this.q8_1 = 2;
              suspendResult = this.v3k_1.r2d(newResponse, this);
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
            return Unit$instance;
          case 4:
            throw this.t8_1;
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
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).y3k = function ($this$intercept, response, completion) {
    var i = new AfterReceiveHook$AfterReceiveHook$install$slambda(this.u3k_1, completion);
    i.v3k_1 = $this$intercept;
    i.w3k_1 = response;
    return i;
  };
  function AfterReceiveHook$AfterReceiveHook$install$slambda_0($handler, resultContinuation) {
    var i = new AfterReceiveHook$AfterReceiveHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, response, $completion) {
      return i.x3k($this$intercept, response, $completion);
    }, 2);
  }
  function AfterReceiveHook() {
  }
  protoOf(AfterReceiveHook).z3k = function (client, handler) {
    var tmp = HttpReceivePipeline$Phases$getInstance().c3l_1;
    client.b3b_1.r2e(tmp, AfterReceiveHook$AfterReceiveHook$install$slambda_0(handler, null));
  };
  protoOf(AfterReceiveHook).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.z3k(client, isSuspendFunction(tmp, 1) ? tmp : THROW_CCE());
  };
  function withObservableDownload(_this__u8e3s4, listener) {
    _init_properties_BodyProgress_kt__s0v569();
    var tmp = _this__u8e3s4.w3e();
    return replaceResponse(tmp, VOID, withObservableDownload$lambda(listener)).d3c();
  }
  function BodyProgress$lambda($this$createClientPlugin) {
    _init_properties_BodyProgress_kt__s0v569();
    $this$createClientPlugin.i3l(AfterRenderHook$instance, BodyProgress$lambda$slambda_0(null));
    $this$createClientPlugin.i3l(AfterReceiveHook$instance, BodyProgress$lambda$slambda_2(null));
    return Unit$instance;
  }
  function BodyProgress$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(BodyProgress$lambda$slambda).t3l = function (request, content, $completion) {
    return this.u3l(request, content, $completion).y8();
  };
  protoOf(BodyProgress$lambda$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.t3l(tmp_0, tmp_1 instanceof OutgoingContent ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(BodyProgress$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
          var tmp0_elvis_lhs = this.r3l_1.i3d_1.q28(get_UploadProgressListenerAttributeKey());
          var tmp_0;
          if (tmp0_elvis_lhs == null) {
            return null;
          } else {
            tmp_0 = tmp0_elvis_lhs;
          }
          var listener = tmp_0;
          return new ObservableContent(this.s3l_1, this.r3l_1.h3d_1, listener);
        } else if (tmp === 1) {
          throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(BodyProgress$lambda$slambda).u3l = function (request, content, completion) {
    var i = new BodyProgress$lambda$slambda(completion);
    i.r3l_1 = request;
    i.s3l_1 = content;
    return i;
  };
  function BodyProgress$lambda$slambda_0(resultContinuation) {
    var i = new BodyProgress$lambda$slambda(resultContinuation);
    return constructCallableReference(function (request, content, $completion) {
      return i.t3l(request, content, $completion);
    }, 2);
  }
  function BodyProgress$lambda$slambda_1(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(BodyProgress$lambda$slambda_1).e3m = function (response, $completion) {
    return this.f3m(response, $completion).y8();
  };
  protoOf(BodyProgress$lambda$slambda_1).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.e3m(tmp instanceof HttpResponse ? tmp : THROW_CCE(), $completion);
  };
  protoOf(BodyProgress$lambda$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
          var tmp0_elvis_lhs = this.d3m_1.w3e().r3e().s3e().q28(get_DownloadProgressListenerAttributeKey());
          var tmp_0;
          if (tmp0_elvis_lhs == null) {
            return null;
          } else {
            tmp_0 = tmp0_elvis_lhs;
          }
          var listener = tmp_0;
          return withObservableDownload(this.d3m_1, listener);
        } else if (tmp === 1) {
          throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(BodyProgress$lambda$slambda_1).f3m = function (response, completion) {
    var i = new BodyProgress$lambda$slambda_1(completion);
    i.d3m_1 = response;
    return i;
  };
  function BodyProgress$lambda$slambda_2(resultContinuation) {
    var i = new BodyProgress$lambda$slambda_1(resultContinuation);
    return constructCallableReference(function (response, $completion) {
      return i.e3m(response, $completion);
    }, 1);
  }
  function withObservableDownload$lambda($listener) {
    return function ($this$replaceResponse) {
      return observable($this$replaceResponse.x3e(), $this$replaceResponse.n1a(), contentLength($this$replaceResponse), $listener);
    };
  }
  var properties_initialized_BodyProgress_kt_pmfrhr;
  function _init_properties_BodyProgress_kt__s0v569() {
    var state = properties_initialized_BodyProgress_kt_pmfrhr;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_BodyProgress_kt_pmfrhr = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'UploadProgressListenerAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(ProgressListener);
      var tmp_0 = !(null == null) && isInterface(null, ProgressListener);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(ProgressListener), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      UploadProgressListenerAttributeKey = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'DownloadProgressListenerAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(ProgressListener);
      var tmp_4 = !(null == null) && isInterface(null, ProgressListener);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(ProgressListener), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      DownloadProgressListenerAttributeKey = new AttributeKey(name_0, tmp$ret$1_0);
      BodyProgress = createClientPlugin('BodyProgress', BodyProgress$lambda);
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_BodyProgress_kt_pmfrhr = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_DefaultRequest_kt_au5efk;
  function get_ValidateMark() {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    return ValidateMark;
  }
  var ValidateMark;
  function get_LOGGER() {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    return LOGGER;
  }
  var LOGGER;
  function addDefaultResponseValidation(_this__u8e3s4) {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    HttpResponseValidator(_this__u8e3s4, addDefaultResponseValidation$lambda(_this__u8e3s4));
  }
  function ResponseException(response, cachedResponseText) {
    IllegalStateException$IllegalStateException_init_$Init$_0('Bad response: ' + response.toString() + '. Text: "' + cachedResponseText + '"', this);
    captureStack(this, ResponseException);
    this.g3m_1 = response;
  }
  function RedirectResponseException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, RedirectResponseException);
    this.i3m_1 = 'Unhandled redirect: ' + response.w3e().r3e().e3f().m2o_1 + ' ' + response.w3e().r3e().f3f().toString() + '. ' + ('Status: ' + response.y3e().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(RedirectResponseException).e = function () {
    return this.i3m_1;
  };
  function ClientRequestException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, ClientRequestException);
    this.k3m_1 = 'Client request(' + response.w3e().r3e().e3f().m2o_1 + ' ' + response.w3e().r3e().f3f().toString() + ') ' + ('invalid: ' + response.y3e().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(ClientRequestException).e = function () {
    return this.k3m_1;
  };
  function ServerResponseException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, ServerResponseException);
    this.m3m_1 = 'Server error(' + response.w3e().r3e().e3f().m2o_1 + ' ' + response.w3e().r3e().f3f().toString() + ': ' + (response.y3e().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(ServerResponseException).e = function () {
    return this.m3m_1;
  };
  function addDefaultResponseValidation$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(addDefaultResponseValidation$lambda$slambda).z3m = function (response, $completion) {
    return this.f3m(response, $completion).y8();
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.z3m(tmp instanceof HttpResponse ? tmp : THROW_CCE(), $completion);
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            var expectSuccess = this.v3m_1.w3e().s3e().p28(get_ExpectSuccessAttributeKey());
            if (!expectSuccess) {
              var this_0 = get_LOGGER();
              if (get_isTraceEnabled(this_0)) {
                this_0.m2f('Skipping default response validation for ' + this.v3m_1.w3e().r3e().f3f().toString());
              }
              return Unit$instance;
            }

            this.x3m_1 = this.v3m_1.y3e().a2r_1;
            var originCall = this.v3m_1.w3e();
            if (this.x3m_1 < 300 || originCall.s3e().r28(get_ValidateMark())) {
              return Unit$instance;
            }

            this.q8_1 = 1;
            suspendResult = save(originCall, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var this_1 = suspendResult;
            this_1.s3e().s28(get_ValidateMark(), Unit$instance);
            var exceptionCall = this_1;
            this.w3m_1 = exceptionCall.d3c();
            this.r8_1 = 3;
            this.q8_1 = 2;
            suspendResult = bodyAsText(this.w3m_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.y3m_1 = suspendResult;
            this.r8_1 = 5;
            this.q8_1 = 4;
            continue $sm;
          case 3:
            this.r8_1 = 5;
            if (this.t8_1 instanceof MalformedInputException) {
              var _unused_var__etf5q3 = this.t8_1;
              this.y3m_1 = '<body failed decoding>';
              this.q8_1 = 4;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 4:
            this.r8_1 = 5;
            var exceptionResponseText = this.y3m_1;
            var tmp0_subject = this.x3m_1;
            var exception = (300 <= tmp0_subject ? tmp0_subject <= 399 : false) ? new RedirectResponseException(this.w3m_1, exceptionResponseText) : (400 <= tmp0_subject ? tmp0_subject <= 499 : false) ? new ClientRequestException(this.w3m_1, exceptionResponseText) : (500 <= tmp0_subject ? tmp0_subject <= 599 : false) ? new ServerResponseException(this.w3m_1, exceptionResponseText) : new ResponseException(this.w3m_1, exceptionResponseText);
            var this_2 = get_LOGGER();
            if (get_isTraceEnabled(this_2)) {
              this_2.n2f('Default response validation for ' + this.v3m_1.w3e().r3e().f3f().toString() + ' failed with exception', exception);
            }

            throw exception;
          case 5:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 5) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).f3m = function (response, completion) {
    var i = new addDefaultResponseValidation$lambda$slambda(completion);
    i.v3m_1 = response;
    return i;
  };
  function addDefaultResponseValidation$lambda$slambda_0(resultContinuation) {
    var i = new addDefaultResponseValidation$lambda$slambda(resultContinuation);
    return constructCallableReference(function (response, $completion) {
      return i.z3m(response, $completion);
    }, 1);
  }
  function addDefaultResponseValidation$lambda($this_addDefaultResponseValidation) {
    return function ($this$HttpResponseValidator) {
      $this$HttpResponseValidator.c3n_1 = $this_addDefaultResponseValidation.w3d_1;
      $this$HttpResponseValidator.d3n(addDefaultResponseValidation$lambda$slambda_0(null));
      return Unit$instance;
    };
  }
  var properties_initialized_DefaultResponseValidation_kt_akvzqt;
  function _init_properties_DefaultResponseValidation_kt__wcn8vr() {
    var state = properties_initialized_DefaultResponseValidation_kt_akvzqt;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultResponseValidation_kt_akvzqt = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ValidateMark';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Unit);
      var tmp_0 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ValidateMark = new AttributeKey(name, tmp$ret$1);
      LOGGER = KtorSimpleLogger('io.ktor.client.plugins.DefaultResponseValidation');
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_DefaultResponseValidation_kt_akvzqt = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_0() {
    _init_properties_DefaultTransform_kt__20knxx();
    return LOGGER_0;
  }
  var LOGGER_0;
  function defaultTransformers(_this__u8e3s4) {
    _init_properties_DefaultTransform_kt__20knxx();
    var tmp = HttpRequestPipeline$Phases$getInstance().j3k_1;
    _this__u8e3s4.y3a_1.r2e(tmp, defaultTransformers$slambda_0(null));
    var clientScope = _this__u8e3s4;
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().c3e_1;
    _this__u8e3s4.z3a_1.r2e(tmp_0, defaultTransformers$slambda_2(clientScope, null));
    platformResponseDefaultTransformers(_this__u8e3s4);
  }
  function defaultTransformers$1$content$1($contentType, $body) {
    this.h3n_1 = $body;
    OutgoingContent$ByteArrayContent.call(this);
    this.f3n_1 = $contentType == null ? ContentType$Application$getInstance().e2h_1 : $contentType;
    this.g3n_1 = fromInt($body.length);
  }
  protoOf(defaultTransformers$1$content$1).m2t = function () {
    return this.f3n_1;
  };
  protoOf(defaultTransformers$1$content$1).n2t = function () {
    return this.g3n_1;
  };
  protoOf(defaultTransformers$1$content$1).o2t = function () {
    return this.h3n_1;
  };
  function defaultTransformers$1$content$2($this_intercept, $contentType, $body) {
    this.l3n_1 = $body;
    OutgoingContent$ReadChannelContent.call(this);
    var tmp0_safe_receiver = $this_intercept.n2e_1.f3d_1.qd('Content-Length');
    this.j3n_1 = tmp0_safe_receiver == null ? null : toLong(tmp0_safe_receiver);
    this.k3n_1 = $contentType == null ? ContentType$Application$getInstance().e2h_1 : $contentType;
  }
  protoOf(defaultTransformers$1$content$2).n2t = function () {
    return this.j3n_1;
  };
  protoOf(defaultTransformers$1$content$2).m2t = function () {
    return this.k3n_1;
  };
  protoOf(defaultTransformers$1$content$2).m2v = function () {
    return this.l3n_1;
  };
  function defaultTransformers$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda).w3b = function ($this$intercept, body, $completion) {
    return this.x3b($this$intercept, body, $completion).y8();
  };
  protoOf(defaultTransformers$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(defaultTransformers$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            if (this.u3n_1.n2e_1.f3d_1.qd('Accept') == null) {
              this.u3n_1.n2e_1.f3d_1.g2b('Accept', '*/*');
            }

            var contentType_0 = contentType(this.u3n_1.n2e_1);
            var tmp0_subject = this.v3n_1;
            var tmp_0;
            if (typeof tmp0_subject === 'string') {
              tmp_0 = new TextContent(this.v3n_1, contentType_0 == null ? ContentType$Text$getInstance().w2i_1 : contentType_0);
            } else {
              if (isByteArray(tmp0_subject)) {
                tmp_0 = new defaultTransformers$1$content$1(contentType_0, this.v3n_1);
              } else {
                if (isInterface(tmp0_subject, ByteReadChannel)) {
                  tmp_0 = new defaultTransformers$1$content$2(this.u3n_1, contentType_0, this.v3n_1);
                } else {
                  if (tmp0_subject instanceof OutgoingContent) {
                    tmp_0 = this.v3n_1;
                  } else {
                    tmp_0 = platformRequestDefaultTransform(contentType_0, this.u3n_1.n2e_1, this.v3n_1);
                  }
                }
              }
            }

            var content = tmp_0;
            if (!((content == null ? null : content.m2t()) == null)) {
              this.u3n_1.n2e_1.f3d_1.j2b('Content-Type');
              var this_0 = get_LOGGER_0();
              if (get_isTraceEnabled(this_0)) {
                this_0.m2f('Transformed with default transformers request body for ' + this.u3n_1.n2e_1.d3d_1.toString() + ' from ' + toString(getKClassFromExpression(this.v3n_1)));
              }
              this.q8_1 = 1;
              suspendResult = this.u3n_1.r2d(content, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 2;
              continue $sm;
            }

          case 1:
            this.q8_1 = 2;
            continue $sm;
          case 2:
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
  protoOf(defaultTransformers$slambda).x3b = function ($this$intercept, body, completion) {
    var i = new defaultTransformers$slambda(completion);
    i.u3n_1 = $this$intercept;
    i.v3n_1 = body;
    return i;
  };
  function defaultTransformers$slambda_0(resultContinuation) {
    var i = new defaultTransformers$slambda(resultContinuation);
    return constructCallableReference(function ($this$intercept, body, $completion) {
      return i.w3b($this$intercept, body, $completion);
    }, 2);
  }
  function defaultTransformers$slambda$defaultTransformers$slambda$slambda($body, $response, resultContinuation) {
    this.e3o_1 = $body;
    this.f3o_1 = $response;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).p30 = function ($this$writer, $completion) {
    return this.q30($this$writer, $completion).y8();
  };
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p30(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = copyTo(this.e3o_1, this.g3o_1.k25_1, new Long(-1, 2147483647), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            rethrowCloseCauseIfNeeded(this.e3o_1);
            this.r8_1 = 4;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            this.r8_1 = 4;
            return Unit$instance;
          case 3:
            this.r8_1 = 4;
            if (this.t8_1 instanceof CancellationException) {
              var cause = this.t8_1;
              cancel(this.f3o_1, cause);
              throw cause;
            } else {
              if (this.t8_1 instanceof Error) {
                var cause_0 = this.t8_1;
                cancel_0(this.f3o_1, 'Receive failed', cause_0);
                throw cause_0;
              } else {
                throw this.t8_1;
              }
            }

          case 4:
            throw this.t8_1;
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
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).q30 = function ($this$writer, completion) {
    var i = new defaultTransformers$slambda$defaultTransformers$slambda$slambda(this.e3o_1, this.f3o_1, completion);
    i.g3o_1 = $this$writer;
    return i;
  };
  function defaultTransformers$slambda$defaultTransformers$slambda$slambda_0($body, $response, resultContinuation) {
    var i = new defaultTransformers$slambda$defaultTransformers$slambda$slambda($body, $response, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.p30($this$writer, $completion);
    }, 1);
  }
  function defaultTransformers$slambda$defaultTransformers$slambda$lambda($responseJobHolder) {
    return function (it) {
      $responseJobHolder.f1h();
      return Unit$instance;
    };
  }
  function defaultTransformers$slambda_1($clientScope, resultContinuation) {
    this.p3o_1 = $clientScope;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda_1).r3c = function ($this$intercept, _destruct__k2r9zo, $completion) {
    return this.s3c($this$intercept, _destruct__k2r9zo, $completion).y8();
  };
  protoOf(defaultTransformers$slambda_1).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r3c(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(defaultTransformers$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 12;
            this.s3o_1 = this.r3o_1.fg();
            var body = this.r3o_1.gg();
            if (!isInterface(body, ByteReadChannel))
              return Unit$instance;
            var response = this.q3o_1.n2e_1.d3c();
            var tmp0_subject = this.s3o_1.e2f_1;
            if (tmp0_subject.equals(getKClass(Unit))) {
              cancel_1(body);
              this.q8_1 = 10;
              suspendResult = this.q3o_1.r2d(new HttpResponseContainer(this.s3o_1, Unit$instance), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              if (tmp0_subject.equals(PrimitiveClasses$getInstance().sb())) {
                this.q8_1 = 8;
                suspendResult = readBuffer(body, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp0_subject.equals(getKClass(Source)) || tmp0_subject.equals(getKClass(Source))) {
                  this.q8_1 = 6;
                  suspendResult = readBuffer(body, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject.equals(PrimitiveClasses$getInstance().bc())) {
                    this.q8_1 = 4;
                    suspendResult = toByteArray(body, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp0_subject.equals(getKClass(ByteReadChannel))) {
                      var responseJobHolder = Job(get_job(response.n1a()));
                      var byteChannel = new ByteChannel();
                      var this_0 = writer_0(this.p3o_1, VOID, byteChannel, defaultTransformers$slambda$defaultTransformers$slambda$slambda_0(body, response, null));
                      invokeOnCompletion(this_0, defaultTransformers$slambda$defaultTransformers$slambda$lambda(responseJobHolder));
                      attachJob(byteChannel, get_job(response.n1a()));
                      attachWriterJob(body, this_0);
                      var channel = this_0.p1z_1;
                      this.q8_1 = 3;
                      suspendResult = this.q3o_1.r2d(new HttpResponseContainer(this.s3o_1, channel), this);
                      if (suspendResult === get_COROUTINE_SUSPENDED()) {
                        return suspendResult;
                      }
                      continue $sm;
                    } else {
                      if (tmp0_subject.equals(getKClass(HttpStatusCode))) {
                        cancel_1(body);
                        this.q8_1 = 2;
                        suspendResult = this.q3o_1.r2d(new HttpResponseContainer(this.s3o_1, response.y3e()), this);
                        if (suspendResult === get_COROUTINE_SUSPENDED()) {
                          return suspendResult;
                        }
                        continue $sm;
                      } else {
                        if (tmp0_subject.equals(getKClass(MultiPartData))) {
                          var tmp0 = this.q3o_1.n2e_1.d3c().b2o().qd('Content-Type');
                          var tmp$ret$0;
                          l$ret$1: do {
                            if (tmp0 == null) {
                              var message = 'No content type provided for multipart';
                              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                            } else {
                              tmp$ret$0 = tmp0;
                              break l$ret$1;
                            }
                          }
                           while (false);
                          var rawContentType = tmp$ret$0;
                          var contentType = ContentType$Companion$getInstance().xn(rawContentType);
                          if (!contentType.q2j(ContentType$MultiPart$getInstance().p2i_1)) {
                            var message_0 = 'Expected multipart/form-data, got ' + contentType.toString();
                            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
                          }
                          var tmp1_safe_receiver = this.q3o_1.n2e_1.d3c().b2o().qd('Content-Length');
                          var contentLength_0 = tmp1_safe_receiver == null ? null : toLong(tmp1_safe_receiver);
                          var body_0 = new CIOMultipartDataBase(this.q3o_1.n1a(), body, rawContentType, contentLength_0);
                          var parsedResponse = new HttpResponseContainer(this.s3o_1, body_0);
                          this.q8_1 = 1;
                          suspendResult = this.q3o_1.r2d(parsedResponse, this);
                          if (suspendResult === get_COROUTINE_SUSPENDED()) {
                            return suspendResult;
                          }
                          continue $sm;
                        } else {
                          this.t3o_1 = null;
                          this.q8_1 = 11;
                          continue $sm;
                        }
                      }
                    }
                  }
                }
              }
            }

          case 1:
            this.t3o_1 = suspendResult;
            this.q8_1 = 11;
            continue $sm;
          case 2:
            this.t3o_1 = suspendResult;
            this.q8_1 = 11;
            continue $sm;
          case 3:
            this.t3o_1 = suspendResult;
            this.q8_1 = 11;
            continue $sm;
          case 4:
            var bytes = suspendResult;
            checkContentLength(contentLength(this.q3o_1.n2e_1.d3c()), fromInt(bytes.length), this.q3o_1.n2e_1.r3e().e3f());
            this.q8_1 = 5;
            suspendResult = this.q3o_1.r2d(new HttpResponseContainer(this.s3o_1, bytes), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.t3o_1 = suspendResult;
            this.q8_1 = 11;
            continue $sm;
          case 6:
            var ARGUMENT = suspendResult;
            var ARGUMENT_0 = new HttpResponseContainer(this.s3o_1, ARGUMENT);
            this.q8_1 = 7;
            suspendResult = this.q3o_1.r2d(ARGUMENT_0, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            this.t3o_1 = suspendResult;
            this.q8_1 = 11;
            continue $sm;
          case 8:
            var ARGUMENT_1 = suspendResult;
            var ARGUMENT_2 = readText(ARGUMENT_1);
            var ARGUMENT_3 = toInt(ARGUMENT_2);
            var ARGUMENT_4 = new HttpResponseContainer(this.s3o_1, ARGUMENT_3);
            this.q8_1 = 9;
            suspendResult = this.q3o_1.r2d(ARGUMENT_4, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 9:
            this.t3o_1 = suspendResult;
            this.q8_1 = 11;
            continue $sm;
          case 10:
            this.t3o_1 = suspendResult;
            this.q8_1 = 11;
            continue $sm;
          case 11:
            var result = this.t3o_1;
            if (!(result == null)) {
              var this_1 = get_LOGGER_0();
              if (get_isTraceEnabled(this_1)) {
                this_1.m2f('Transformed with default transformers response body for ' + this.q3o_1.n2e_1.r3e().f3f().toString() + ' to ' + toString(this.s3o_1.e2f_1));
              }
            }

            return Unit$instance;
          case 12:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 12) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(defaultTransformers$slambda_1).s3c = function ($this$intercept, _destruct__k2r9zo, completion) {
    var i = new defaultTransformers$slambda_1(this.p3o_1, completion);
    i.q3o_1 = $this$intercept;
    i.r3o_1 = _destruct__k2r9zo;
    return i;
  };
  function defaultTransformers$slambda_2($clientScope, resultContinuation) {
    var i = new defaultTransformers$slambda_1($clientScope, resultContinuation);
    return constructCallableReference(function ($this$intercept, _destruct__k2r9zo, $completion) {
      return i.r3c($this$intercept, _destruct__k2r9zo, $completion);
    }, 2);
  }
  var properties_initialized_DefaultTransform_kt_ossax9;
  function _init_properties_DefaultTransform_kt__20knxx() {
    var state = properties_initialized_DefaultTransform_kt_ossax9;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultTransform_kt_ossax9 = 0;
    try {
      LOGGER_0 = KtorSimpleLogger('io.ktor.client.plugins.defaultTransformers');
    } catch ($p) {
      var reason = $p;
      properties_initialized_DefaultTransform_kt_ossax9 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_1() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return LOGGER_1;
  }
  var LOGGER_1;
  function get_HttpCallValidator() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return HttpCallValidator;
  }
  var HttpCallValidator;
  function get_ExpectSuccessAttributeKey() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return ExpectSuccessAttributeKey;
  }
  var ExpectSuccessAttributeKey;
  function HttpCallValidatorConfig() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.a3n_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    this.b3n_1 = ArrayList$ArrayList_init_$Create$();
    this.c3n_1 = true;
  }
  protoOf(HttpCallValidatorConfig).d3n = function (block) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.a3n_1.c1(block);
  };
  function HttpResponseValidator(_this__u8e3s4, block) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    _this__u8e3s4.l3e(get_HttpCallValidator(), block);
  }
  function ExceptionHandlerWrapper() {
  }
  function RequestExceptionHandlerWrapper() {
  }
  var RequestError$instance;
  function RequestError$RequestError$install$slambda($handler, resultContinuation) {
    this.c3p_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RequestError$RequestError$install$slambda).w3b = function ($this$intercept, it, $completion) {
    return this.x3b($this$intercept, it, $completion).y8();
  };
  protoOf(RequestError$RequestError$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(RequestError$RequestError$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.d3p_1.s2d(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.f3p_1 = suspendResult;
            this.r8_1 = 5;
            this.q8_1 = 4;
            continue $sm;
          case 2:
            this.r8_1 = 5;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              this.q8_1 = 3;
              suspendResult = this.c3p_1(HttpRequest(this.d3p_1.n2e_1), cause, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 3:
            var error = suspendResult;
            if (!(error == null))
              throw error;
            this.f3p_1 = Unit$instance;
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.r8_1 = 5;
            return Unit$instance;
          case 5:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 5) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(RequestError$RequestError$install$slambda).x3b = function ($this$intercept, it, completion) {
    var i = new RequestError$RequestError$install$slambda(this.c3p_1, completion);
    i.d3p_1 = $this$intercept;
    i.e3p_1 = it;
    return i;
  };
  function RequestError$RequestError$install$slambda_0($handler, resultContinuation) {
    var i = new RequestError$RequestError$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.w3b($this$intercept, it, $completion);
    }, 2);
  }
  function RequestError() {
  }
  protoOf(RequestError).g3p = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().g3k_1;
    client.y3a_1.r2e(tmp, RequestError$RequestError$install$slambda_0(handler, null));
  };
  protoOf(RequestError).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.g3p(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  var ReceiveError$instance;
  function ReceiveError$ReceiveError$install$slambda($handler, resultContinuation) {
    this.p3p_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReceiveError$ReceiveError$install$slambda).r3c = function ($this$intercept, it, $completion) {
    return this.s3c($this$intercept, it, $completion).y8();
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r3c(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.q3p_1.s2d(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.s3p_1 = suspendResult;
            this.r8_1 = 5;
            this.q8_1 = 4;
            continue $sm;
          case 2:
            this.r8_1 = 5;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              this.q8_1 = 3;
              suspendResult = this.p3p_1(this.q3p_1.n2e_1.r3e(), cause, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 3:
            var error = suspendResult;
            if (!(error == null))
              throw error;
            this.s3p_1 = Unit$instance;
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.r8_1 = 5;
            return Unit$instance;
          case 5:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 5) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).s3c = function ($this$intercept, it, completion) {
    var i = new ReceiveError$ReceiveError$install$slambda(this.p3p_1, completion);
    i.q3p_1 = $this$intercept;
    i.r3p_1 = it;
    return i;
  };
  function ReceiveError$ReceiveError$install$slambda_0($handler, resultContinuation) {
    var i = new ReceiveError$ReceiveError$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.r3c($this$intercept, it, $completion);
    }, 2);
  }
  function ReceiveError() {
  }
  protoOf(ReceiveError).g3p = function (client, handler) {
    var BeforeReceive = new PipelinePhase('BeforeReceive');
    client.z3a_1.q2e(HttpResponsePipeline$Phases$getInstance().b3e_1, BeforeReceive);
    client.z3a_1.r2e(BeforeReceive, ReceiveError$ReceiveError$install$slambda_0(handler, null));
  };
  protoOf(ReceiveError).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.g3p(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function HttpRequest(builder) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return new HttpRequest$1(builder);
  }
  function HttpCallValidatorConfig$_init_$ref_m1o2g9() {
    return constructCallableReference(function () {
      return new HttpCallValidatorConfig();
    }, 0, 0, 20, '<init>');
  }
  function HttpCallValidator$lambda($this$createClientPlugin) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    var responseValidators = reversed($this$createClientPlugin.f3l_1.a3n_1);
    var callExceptionHandlers = reversed($this$createClientPlugin.f3l_1.b3n_1);
    var expectSuccess = $this$createClientPlugin.f3l_1.c3n_1;
    $this$createClientPlugin.i3l(SetupRequest$instance, HttpCallValidator$lambda$slambda_0(expectSuccess, null));
    $this$createClientPlugin.i3l(Send$instance, HttpCallValidator$lambda$slambda_2(responseValidators, null));
    $this$createClientPlugin.i3l(RequestError$instance, HttpCallValidator$lambda$slambda_4(callExceptionHandlers, null));
    $this$createClientPlugin.i3l(ReceiveError$instance, HttpCallValidator$lambda$slambda_6(callExceptionHandlers, null));
    return Unit$instance;
  }
  function invoke$validateResponse(responseValidators, response, $completion) {
    return (new $invoke$validateResponseCOROUTINE$(responseValidators, response, $completion)).y8();
  }
  function invoke$processException(callExceptionHandlers, cause, request, $completion) {
    return (new $invoke$processExceptionCOROUTINE$(callExceptionHandlers, cause, request, $completion)).y8();
  }
  function HttpCallValidator$lambda$slambda$HttpCallValidator$lambda$slambda$lambda($expectSuccess) {
    return function () {
      return $expectSuccess;
    };
  }
  function HttpCallValidator$lambda$slambda($expectSuccess, resultContinuation) {
    this.y3q_1 = $expectSuccess;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda).a3r = function (request, $completion) {
    return this.b3r(request, $completion).y8();
  };
  protoOf(HttpCallValidator$lambda$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.a3r(tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
          var tmp_0 = get_ExpectSuccessAttributeKey();
          this.z3q_1.i3d_1.v28(tmp_0, HttpCallValidator$lambda$slambda$HttpCallValidator$lambda$slambda$lambda(this.y3q_1));
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpCallValidator$lambda$slambda).b3r = function (request, completion) {
    var i = new HttpCallValidator$lambda$slambda(this.y3q_1, completion);
    i.z3q_1 = request;
    return i;
  };
  function HttpCallValidator$lambda$slambda_0($expectSuccess, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda($expectSuccess, resultContinuation);
    return constructCallableReference(function (request, $completion) {
      return i.a3r(request, $completion);
    }, 1);
  }
  function HttpCallValidator$lambda$slambda_1($responseValidators, resultContinuation) {
    this.k3r_1 = $responseValidators;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_1).o3r = function ($this$on, request, $completion) {
    return this.p3r($this$on, request, $completion).y8();
  };
  protoOf(HttpCallValidator$lambda$slambda_1).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.o3r(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = this.l3r_1.s3r(this.m3r_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.n3r_1 = suspendResult;
            this.q8_1 = 2;
            suspendResult = invoke$validateResponse(this.k3r_1, this.n3r_1.d3c(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return this.n3r_1;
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
  protoOf(HttpCallValidator$lambda$slambda_1).p3r = function ($this$on, request, completion) {
    var i = new HttpCallValidator$lambda$slambda_1(this.k3r_1, completion);
    i.l3r_1 = $this$on;
    i.m3r_1 = request;
    return i;
  };
  function HttpCallValidator$lambda$slambda_2($responseValidators, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_1($responseValidators, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.o3r($this$on, request, $completion);
    }, 2);
  }
  function HttpCallValidator$lambda$slambda_3($callExceptionHandlers, resultContinuation) {
    this.b3s_1 = $callExceptionHandlers;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_3).f3s = function (request, cause, $completion) {
    return this.g3s(request, cause, $completion).y8();
  };
  protoOf(HttpCallValidator$lambda$slambda_3).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, HttpRequest_0) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.f3s(tmp_0, tmp_1 instanceof Error ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_3).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.e3s_1 = unwrapCancellationException(this.d3s_1);
            this.q8_1 = 1;
            suspendResult = invoke$processException(this.b3s_1, this.e3s_1, this.c3s_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return this.e3s_1;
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
  protoOf(HttpCallValidator$lambda$slambda_3).g3s = function (request, cause, completion) {
    var i = new HttpCallValidator$lambda$slambda_3(this.b3s_1, completion);
    i.c3s_1 = request;
    i.d3s_1 = cause;
    return i;
  };
  function HttpCallValidator$lambda$slambda_4($callExceptionHandlers, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_3($callExceptionHandlers, resultContinuation);
    return constructCallableReference(function (request, cause, $completion) {
      return i.f3s(request, cause, $completion);
    }, 2);
  }
  function HttpCallValidator$lambda$slambda_5($callExceptionHandlers, resultContinuation) {
    this.p3s_1 = $callExceptionHandlers;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_5).f3s = function (request, cause, $completion) {
    return this.g3s(request, cause, $completion).y8();
  };
  protoOf(HttpCallValidator$lambda$slambda_5).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, HttpRequest_0) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.f3s(tmp_0, tmp_1 instanceof Error ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_5).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.s3s_1 = unwrapCancellationException(this.r3s_1);
            this.q8_1 = 1;
            suspendResult = invoke$processException(this.p3s_1, this.s3s_1, this.q3s_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return this.s3s_1;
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
  protoOf(HttpCallValidator$lambda$slambda_5).g3s = function (request, cause, completion) {
    var i = new HttpCallValidator$lambda$slambda_5(this.p3s_1, completion);
    i.q3s_1 = request;
    i.r3s_1 = cause;
    return i;
  };
  function HttpCallValidator$lambda$slambda_6($callExceptionHandlers, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_5($callExceptionHandlers, resultContinuation);
    return constructCallableReference(function (request, cause, $completion) {
      return i.f3s(request, cause, $completion);
    }, 2);
  }
  function $invoke$validateResponseCOROUTINE$(responseValidators, response, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b3q_1 = responseValidators;
    this.c3q_1 = response;
  }
  protoOf($invoke$validateResponseCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            var this_0 = get_LOGGER_1();
            if (get_isTraceEnabled(this_0)) {
              this_0.m2f('Validating response for request ' + this.c3q_1.w3e().r3e().f3f().toString());
            }

            this.d3q_1 = this.b3q_1.t();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!this.d3q_1.u()) {
              this.q8_1 = 3;
              continue $sm;
            }

            var element = this.d3q_1.v();
            this.q8_1 = 2;
            suspendResult = element(this.c3q_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.q8_1 = 1;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.t8_1;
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
  function $invoke$processExceptionCOROUTINE$(callExceptionHandlers, cause, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m3q_1 = callExceptionHandlers;
    this.n3q_1 = cause;
    this.o3q_1 = request;
  }
  protoOf($invoke$processExceptionCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            var tmp0 = get_LOGGER_1();
            var cause = this.n3q_1;
            if (get_isTraceEnabled(tmp0)) {
              tmp0.n2f('Processing exception ' + toString(getKClassFromExpression(this.n3q_1)) + ' for request ' + this.o3q_1.f3f().toString(), cause);
            }

            this.p3q_1 = this.m3q_1.t();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!this.p3q_1.u()) {
              this.q8_1 = 5;
              continue $sm;
            }

            var element = this.p3q_1.v();
            if (element instanceof ExceptionHandlerWrapper) {
              this.q8_1 = 3;
              suspendResult = element.u3s_1(this.n3q_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              if (element instanceof RequestExceptionHandlerWrapper) {
                this.q8_1 = 2;
                suspendResult = element.t3s_1(this.n3q_1, this.o3q_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                noWhenBranchMatchedException();
              }
            }

            break;
          case 2:
            this.q8_1 = 4;
            continue $sm;
          case 3:
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.q8_1 = 1;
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
  function HttpRequest$1($builder) {
    this.z3s_1 = $builder;
    this.v3s_1 = $builder.e3d_1;
    this.w3s_1 = $builder.d3d_1.t2j();
    this.x3s_1 = $builder.i3d_1;
    this.y3s_1 = $builder.f3d_1.t2j();
  }
  protoOf(HttpRequest$1).w3e = function () {
    // Inline function 'kotlin.error' call
    var message = 'Call is not initialized';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(HttpRequest$1).e3f = function () {
    return this.v3s_1;
  };
  protoOf(HttpRequest$1).f3f = function () {
    return this.w3s_1;
  };
  protoOf(HttpRequest$1).s3e = function () {
    return this.x3s_1;
  };
  protoOf(HttpRequest$1).b2o = function () {
    return this.y3s_1;
  };
  protoOf(HttpRequest$1).g3f = function () {
    var tmp = this.z3s_1.g3d_1;
    var tmp0_elvis_lhs = tmp instanceof OutgoingContent ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Content was not transformed to OutgoingContent yet. Current body is ' + toString(this.z3s_1.g3d_1);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    return tmp_0;
  };
  var properties_initialized_HttpCallValidator_kt_xrx49w;
  function _init_properties_HttpCallValidator_kt__r6yh2y() {
    var state = properties_initialized_HttpCallValidator_kt_xrx49w;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpCallValidator_kt_xrx49w = 0;
    try {
      LOGGER_1 = KtorSimpleLogger('io.ktor.client.plugins.HttpCallValidator');
      var tmp = HttpCallValidatorConfig$_init_$ref_m1o2g9();
      HttpCallValidator = createClientPlugin_0('HttpResponseValidator', tmp, HttpCallValidator$lambda);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ExpectSuccessAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_0 = PrimitiveClasses$getInstance().pb();
      var tmp_1 = !(null == null) && typeof null === 'boolean';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_2;
      try {
        tmp_2 = createKType(PrimitiveClasses$getInstance().pb(), arrayOf([]), false);
      } catch ($p) {
        var tmp_3;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_3 = null;
        } else {
          throw $p;
        }
        tmp_2 = tmp_3;
      }
      var tmp$ret$2 = tmp_2;
      var tmp$ret$1 = new TypeInfo(tmp_0, tmp_1, tmp$ret$2);
      ExpectSuccessAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpCallValidator_kt_xrx49w = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_PLUGIN_INSTALLED_LIST() {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    return PLUGIN_INSTALLED_LIST;
  }
  var PLUGIN_INSTALLED_LIST;
  function plugin(_this__u8e3s4, plugin) {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    var tmp0_elvis_lhs = pluginOrNull(_this__u8e3s4, plugin);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Plugin ' + toString(plugin) + ' is not installed. Consider using `install(' + plugin.m1().toString() + ')` in client config first.');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function pluginOrNull(_this__u8e3s4, plugin) {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    var tmp0_safe_receiver = _this__u8e3s4.c3b_1.q28(get_PLUGIN_INSTALLED_LIST());
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q28(plugin.m1());
  }
  var properties_initialized_HttpClientPlugin_kt_p98320;
  function _init_properties_HttpClientPlugin_kt__cypu1m() {
    var state = properties_initialized_HttpClientPlugin_kt_p98320;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientPlugin_kt_p98320 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ApplicationPluginRegistry';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Attributes);
      var tmp_0 = !(null == null) && isInterface(null, Attributes);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Attributes), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      PLUGIN_INSTALLED_LIST = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientPlugin_kt_p98320 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_2() {
    _init_properties_HttpPlainText_kt__iy89z1();
    return LOGGER_2;
  }
  var LOGGER_2;
  function get_HttpPlainText() {
    _init_properties_HttpPlainText_kt__iy89z1();
    return HttpPlainText;
  }
  var HttpPlainText;
  function HttpPlainTextConfig() {
    // Inline function 'kotlin.collections.mutableSetOf' call
    this.a3t_1 = LinkedHashSet$LinkedHashSet_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.b3t_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.c3t_1 = null;
    this.d3t_1 = Charsets$getInstance().n27_1;
  }
  var RenderRequestHook$instance;
  function RenderRequestHook$RenderRequestHook$install$slambda($handler, resultContinuation) {
    this.m3t_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).w3b = function ($this$intercept, content, $completion) {
    return this.x3b($this$intercept, content, $completion).y8();
  };
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            this.q8_1 = 1;
            suspendResult = this.m3t_1(this.n3t_1.n2e_1, this.o3t_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var result = suspendResult;
            if (!(result == null)) {
              this.q8_1 = 2;
              suspendResult = this.n3t_1.r2d(result, this);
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
            return Unit$instance;
          case 4:
            throw this.t8_1;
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
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).x3b = function ($this$intercept, content, completion) {
    var i = new RenderRequestHook$RenderRequestHook$install$slambda(this.m3t_1, completion);
    i.n3t_1 = $this$intercept;
    i.o3t_1 = content;
    return i;
  };
  function RenderRequestHook$RenderRequestHook$install$slambda_0($handler, resultContinuation) {
    var i = new RenderRequestHook$RenderRequestHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.w3b($this$intercept, content, $completion);
    }, 2);
  }
  function RenderRequestHook() {
  }
  protoOf(RenderRequestHook).p3t = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().j3k_1;
    client.y3a_1.r2e(tmp, RenderRequestHook$RenderRequestHook$install$slambda_0(handler, null));
  };
  protoOf(RenderRequestHook).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.p3t(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function HttpPlainTextConfig$_init_$ref_isjudo() {
    return constructCallableReference(function () {
      return new HttpPlainTextConfig();
    }, 0, 0, 21, '<init>');
  }
  function HttpPlainText$lambda($this$createClientPlugin) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_0 = toList($this$createClientPlugin.f3l_1.b3t_1);
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = HttpPlainText$lambda$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0(tmp);
    var withQuality = sortedWith(this_0, tmp$ret$1);
    var responseCharsetFallback = $this$createClientPlugin.f3l_1.d3t_1;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = $this$createClientPlugin.f3l_1.a3t_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!$this$createClientPlugin.f3l_1.b3t_1.q2(element)) {
        destination.c1(element);
      }
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_0 = HttpPlainText$lambda$lambda_0;
    var tmp$ret$6 = new sam$kotlin_Comparator$0(tmp_0);
    var withoutQuality = sortedWith(destination, tmp$ret$6);
    var tmp_1;
    var tmp0_0 = $this$createClientPlugin.f3l_1.a3t_1;
    var tmp$ret$7;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_2;
      if (isInterface(tmp0_0, Collection)) {
        tmp_2 = tmp0_0.r();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$7 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0_0.t();
      while (_iterator__ex2g4s_0.u()) {
        var element_0 = _iterator__ex2g4s_0.v();
        if (!element_0.equals(Charsets$getInstance().n27_1)) {
          tmp$ret$7 = true;
          break $l$block_0;
        }
      }
      tmp$ret$7 = false;
    }
    if (tmp$ret$7) {
      tmp_1 = true;
    } else {
      var tmp0_1 = $this$createClientPlugin.f3l_1.b3t_1.t2();
      var tmp$ret$9;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(tmp0_1, Collection)) {
          tmp_3 = tmp0_1.r();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$9 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_1 = tmp0_1.t();
        while (_iterator__ex2g4s_1.u()) {
          var element_1 = _iterator__ex2g4s_1.v();
          if (!element_1.equals(Charsets$getInstance().n27_1)) {
            tmp$ret$9 = true;
            break $l$block_2;
          }
        }
        tmp$ret$9 = false;
      }
      tmp_1 = tmp$ret$9;
    }
    var hasRegisteredCharsets = tmp_1;
    var tmp_4;
    if (hasRegisteredCharsets) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_1 = StringBuilder$StringBuilder_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_2 = withoutQuality.t();
      while (_iterator__ex2g4s_2.u()) {
        var element_2 = _iterator__ex2g4s_2.v();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(this_1) > 0) {
          this_1.q(',');
        }
        this_1.q(get_name(element_2));
      }
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_3 = withQuality.t();
      while (_iterator__ex2g4s_3.u()) {
        var element_3 = _iterator__ex2g4s_3.v();
        var charset = element_3.fg();
        var quality = element_3.gg();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(this_1) > 0) {
          this_1.q(',');
        }
        // Inline function 'kotlin.check' call
        if (!(0.0 <= quality ? quality <= 1.0 : false)) {
          throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
        }
        // Inline function 'kotlin.math.roundToInt' call
        var this_2 = 100 * quality;
        var truncatedQuality = roundToInt(this_2) / 100.0;
        this_1.q(get_name(charset) + ';q=' + truncatedQuality);
      }
      tmp_4 = this_1.toString();
    } else {
      tmp_4 = null;
    }
    var acceptCharsetHeader = tmp_4;
    var tmp0_elvis_lhs = $this$createClientPlugin.f3l_1.c3t_1;
    var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? firstOrNull(withoutQuality) : tmp0_elvis_lhs;
    var tmp_5;
    if (tmp1_elvis_lhs == null) {
      var tmp2_safe_receiver = firstOrNull(withQuality);
      tmp_5 = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.dg_1;
    } else {
      tmp_5 = tmp1_elvis_lhs;
    }
    var tmp3_elvis_lhs = tmp_5;
    var requestCharset = tmp3_elvis_lhs == null ? Charsets$getInstance().n27_1 : tmp3_elvis_lhs;
    $this$createClientPlugin.i3l(RenderRequestHook$instance, HttpPlainText$lambda$slambda_0(acceptCharsetHeader, requestCharset, null));
    $this$createClientPlugin.q3t(HttpPlainText$lambda$slambda_2(responseCharsetFallback, null));
    return Unit$instance;
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.r3t_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).ee = function (a, b) {
    return this.r3t_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.ee(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).l3 = function () {
    return this.r3t_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.l3(), other.l3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode(this.l3());
  };
  function HttpPlainText$lambda$lambda(a, b) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.eg_1;
    var tmp$ret$2 = a.eg_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function HttpPlainText$lambda$lambda_0(a, b) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = get_name(a);
    var tmp$ret$2 = get_name(b);
    return compareValues(tmp, tmp$ret$2);
  }
  function invoke$wrapContent(requestCharset, request, content, requestContentType) {
    var contentType = requestContentType == null ? ContentType$Text$getInstance().w2i_1 : requestContentType;
    var tmp2_elvis_lhs = requestContentType == null ? null : charset(requestContentType);
    var charset_0 = tmp2_elvis_lhs == null ? requestCharset : tmp2_elvis_lhs;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Sending request body to ' + request.d3d_1.toString() + ' as text/plain with charset ' + charset_0.toString();
      this_0.m2f(tmp$ret$1);
    }
    return new TextContent(content, withCharset(contentType, charset_0));
  }
  function invoke$read(responseCharsetFallback, call, body) {
    var tmp0_elvis_lhs = charset_0(call.d3c());
    var actualCharset = tmp0_elvis_lhs == null ? responseCharsetFallback : tmp0_elvis_lhs;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Reading response body for ' + call.r3e().f3f().toString() + ' as String with charset ' + actualCharset.toString();
      this_0.m2f(tmp$ret$1);
    }
    return readText_0(body, actualCharset);
  }
  function invoke$addAcceptCharsetHeader(_this__u8e3s4, value) {
    if (value == null || !(_this__u8e3s4.f3d_1.qd('Accept-Charset') == null))
      return Unit$instance;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Adding Accept-Charset=' + value + ' to ' + _this__u8e3s4.d3d_1.toString();
      this_0.m2f(tmp$ret$1);
    }
    _this__u8e3s4.f3d_1.e2b('Accept-Charset', value);
  }
  function HttpPlainText$lambda$slambda($acceptCharsetHeader, $requestCharset, resultContinuation) {
    this.a3u_1 = $acceptCharsetHeader;
    this.b3u_1 = $requestCharset;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpPlainText$lambda$slambda).e3u = function (request, content, $completion) {
    return this.f3u(request, content, $completion).y8();
  };
  protoOf(HttpPlainText$lambda$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.e3u(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpPlainText$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
          invoke$addAcceptCharsetHeader(this.c3u_1, this.a3u_1);
          if (!(typeof this.d3u_1 === 'string'))
            return null;
          var contentType_0 = contentType(this.c3u_1);
          if (!(contentType_0 == null) && !(contentType_0.n2j_1 === ContentType$Text$getInstance().w2i_1.n2j_1)) {
            return null;
          }
          return invoke$wrapContent(this.b3u_1, this.c3u_1, this.d3u_1, contentType_0);
        } else if (tmp === 1) {
          throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpPlainText$lambda$slambda).f3u = function (request, content, completion) {
    var i = new HttpPlainText$lambda$slambda(this.a3u_1, this.b3u_1, completion);
    i.c3u_1 = request;
    i.d3u_1 = content;
    return i;
  };
  function HttpPlainText$lambda$slambda_0($acceptCharsetHeader, $requestCharset, resultContinuation) {
    var i = new HttpPlainText$lambda$slambda($acceptCharsetHeader, $requestCharset, resultContinuation);
    return constructCallableReference(function (request, content, $completion) {
      return i.e3u(request, content, $completion);
    }, 2);
  }
  function HttpPlainText$lambda$slambda_1($responseCharsetFallback, resultContinuation) {
    this.o3u_1 = $responseCharsetFallback;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpPlainText$lambda$slambda_1).t3u = function ($this$transformResponseBody, response, content, requestedType, $completion) {
    return this.u3u($this$transformResponseBody, response, content, requestedType, $completion).y8();
  };
  protoOf(HttpPlainText$lambda$slambda_1).v3u = function (p1, p2, p3, p4, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof TransformResponseBodyContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    var tmp_2 = tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE();
    var tmp_3 = ensureNotNull(p3);
    var tmp_4 = isInterface(tmp_3, ByteReadChannel) ? tmp_3 : THROW_CCE();
    var tmp_5 = ensureNotNull(p4);
    return this.t3u(tmp_0, tmp_2, tmp_4, tmp_5 instanceof TypeInfo ? tmp_5 : THROW_CCE(), $completion);
  };
  protoOf(HttpPlainText$lambda$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            if (!this.s3u_1.e2f_1.equals(PrimitiveClasses$getInstance().xb()))
              return null;
            this.q8_1 = 1;
            suspendResult = readBuffer(this.r3u_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var bodyBytes = suspendResult;
            return invoke$read(this.o3u_1, this.q3u_1.w3e(), bodyBytes);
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
  protoOf(HttpPlainText$lambda$slambda_1).u3u = function ($this$transformResponseBody, response, content, requestedType, completion) {
    var i = new HttpPlainText$lambda$slambda_1(this.o3u_1, completion);
    i.p3u_1 = $this$transformResponseBody;
    i.q3u_1 = response;
    i.r3u_1 = content;
    i.s3u_1 = requestedType;
    return i;
  };
  function HttpPlainText$lambda$slambda_2($responseCharsetFallback, resultContinuation) {
    var i = new HttpPlainText$lambda$slambda_1($responseCharsetFallback, resultContinuation);
    return constructCallableReference(function ($this$transformResponseBody, response, content, requestedType, $completion) {
      return i.t3u($this$transformResponseBody, response, content, requestedType, $completion);
    }, 4);
  }
  var properties_initialized_HttpPlainText_kt_2nx4ox;
  function _init_properties_HttpPlainText_kt__iy89z1() {
    var state = properties_initialized_HttpPlainText_kt_2nx4ox;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpPlainText_kt_2nx4ox = 0;
    try {
      LOGGER_2 = KtorSimpleLogger('io.ktor.client.plugins.HttpPlainText');
      var tmp = HttpPlainTextConfig$_init_$ref_isjudo();
      HttpPlainText = createClientPlugin_0('HttpPlainText', tmp, HttpPlainText$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpPlainText_kt_2nx4ox = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ALLOWED_FOR_REDIRECT() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return ALLOWED_FOR_REDIRECT;
  }
  var ALLOWED_FOR_REDIRECT;
  function get_LOGGER_3() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return LOGGER_3;
  }
  var LOGGER_3;
  function get_HttpResponseRedirectEvent() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return HttpResponseRedirectEvent;
  }
  var HttpResponseRedirectEvent;
  function get_HttpRedirect() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return HttpRedirect;
  }
  var HttpRedirect;
  function HttpRedirectConfig() {
    this.w3u_1 = true;
    this.x3u_1 = false;
  }
  function isRedirect(_this__u8e3s4) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var tmp0_subject = _this__u8e3s4.a2r_1;
    return tmp0_subject === HttpStatusCode$Companion$getInstance().i2p_1.a2r_1 || tmp0_subject === HttpStatusCode$Companion$getInstance().j2p_1.a2r_1 || (tmp0_subject === HttpStatusCode$Companion$getInstance().o2p_1.a2r_1 || (tmp0_subject === HttpStatusCode$Companion$getInstance().p2p_1.a2r_1 || tmp0_subject === HttpStatusCode$Companion$getInstance().k2p_1.a2r_1)) ? true : false;
  }
  function removeDotSegments(_this__u8e3s4) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(_this__u8e3s4, Collection)) {
        tmp = _this__u8e3s4.r();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = _this__u8e3s4.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (element === '.' || element === '..') {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0)
      return _this__u8e3s4;
    var segments = firstOrNull(_this__u8e3s4) === '' ? _this__u8e3s4 : plus_0(listOf_0(''), _this__u8e3s4);
    var output = ArrayList$ArrayList_init_$Create$_0(segments.d1());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = segments.t();
    while (_iterator__ex2g4s_0.u()) {
      var item = _iterator__ex2g4s_0.v();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var isLast = checkIndexOverflow(_unary__edvuaz) === get_lastIndex(segments);
      switch (item) {
        case '.':
          if (isLast) {
            output.c1('');
          }

          break;
        case '..':
          if (output.d1() > 1) {
            output.y2(get_lastIndex(output));
          }

          if (isLast) {
            output.c1('');
          }

          break;
        default:
          output.c1(item);
          break;
      }
    }
    return output;
  }
  function HttpRedirectConfig$_init_$ref_rhym9t() {
    return constructCallableReference(function () {
      return new HttpRedirectConfig();
    }, 0, 0, 22, '<init>');
  }
  function HttpRedirect$lambda($this$createClientPlugin) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var checkHttpMethod = $this$createClientPlugin.f3l_1.w3u_1;
    var allowHttpsDowngrade = $this$createClientPlugin.f3l_1.x3u_1;
    $this$createClientPlugin.i3l(Send$instance, HttpRedirect$lambda$slambda_0(checkHttpMethod, allowHttpsDowngrade, $this$createClientPlugin, null));
    return Unit$instance;
  }
  function invoke$handleCall(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, $completion) {
    return (new $invoke$handleCallCOROUTINE$(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, $completion)).y8();
  }
  function HttpRedirect$lambda$slambda($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation) {
    this.v3v_1 = $checkHttpMethod;
    this.w3v_1 = $allowHttpsDowngrade;
    this.x3v_1 = $this_createClientPlugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRedirect$lambda$slambda).o3r = function ($this$on, request, $completion) {
    return this.p3r($this$on, request, $completion).y8();
  };
  protoOf(HttpRedirect$lambda$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.o3r(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRedirect$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = this.y3v_1.s3r(this.z3v_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var origin = suspendResult;
            if (this.v3v_1 && !get_ALLOWED_FOR_REDIRECT().j2(origin.r3e().e3f())) {
              return origin;
            }

            this.q8_1 = 2;
            suspendResult = invoke$handleCall(this.y3v_1, this.z3v_1, origin, this.w3v_1, this.x3v_1.e3l_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult;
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
  protoOf(HttpRedirect$lambda$slambda).p3r = function ($this$on, request, completion) {
    var i = new HttpRedirect$lambda$slambda(this.v3v_1, this.w3v_1, this.x3v_1, completion);
    i.y3v_1 = $this$on;
    i.z3v_1 = request;
    return i;
  };
  function HttpRedirect$lambda$slambda_0($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation) {
    var i = new HttpRedirect$lambda$slambda($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.o3r($this$on, request, $completion);
    }, 2);
  }
  function $invoke$handleCallCOROUTINE$(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g3v_1 = _this__u8e3s4;
    this.h3v_1 = context;
    this.i3v_1 = origin;
    this.j3v_1 = allowHttpsDowngrade;
    this.k3v_1 = client;
  }
  protoOf($invoke$handleCallCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.l3v_1 = this.i3v_1;
            this.m3v_1 = this.h3v_1;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.q8_1 = 4;
              continue $sm;
            }

            var previousProtocol = this.l3v_1.r3e().f3f().f2s_1;
            var previousAuthority = get_authority(this.m3v_1.d3d_1);
            if (!isRedirect(this.l3v_1.d3c().y3e()))
              return this.l3v_1;
            var location = this.l3v_1.d3c().b2o().qd('Location');
            if (location == null) {
              get_LOGGER_3().k2f('Location header missing from redirect response ' + this.l3v_1.r3e().f3f().toString() + '; returning response as is');
              return this.l3v_1;
            }

            this.k3v_1.e3b_1.z2v(get_HttpResponseRedirectEvent(), this.l3v_1.d3c());
            var this_0 = get_LOGGER_3();
            if (get_isTraceEnabled(this_0)) {
              this_0.m2f('Received redirect response to ' + location + ' for request ' + this.l3v_1.r3e().f3f().toString());
            }

            var this_1 = new HttpRequestBuilder();
            this_1.y3i(this.m3v_1);
            this_1.d3d_1.p2r_1.v2();
            takeFrom(this_1.d3d_1, location);
            var this_2 = substringBefore(substringBefore(location, Char$__init__impl__fq95zl(35)), Char$__init__impl__fq95zl(63));
            if (charSequenceLength(this_2) > 0) {
              this_1.d3d_1.n2r_1 = removeDotSegments(this_1.d3d_1.n2r_1);
            }

            if (!this.j3v_1 && isSecure(previousProtocol) && !isSecure(this_1.d3d_1.s2r())) {
              var this_3 = get_LOGGER_3();
              if (get_isTraceEnabled(this_3)) {
                this_3.m2f('Blocked redirect from ' + this.l3v_1.r3e().f3f().toString() + ' to ' + location + ' due to HTTPS downgrade');
              }
              return this.l3v_1;
            }

            if (!(previousAuthority === get_authority(this_1.d3d_1))) {
              this_1.f3d_1.j2b('Authorization');
              var this_4 = get_LOGGER_3();
              if (get_isTraceEnabled(this_4)) {
                this_4.m2f('Removing Authorization header for cross-authority redirect: ' + (previousAuthority + ' -> ' + this_1.d3d_1.c2t()));
              }
            }

            this.m3v_1 = this_1;
            this.q8_1 = 2;
            suspendResult = this.g3v_1.s3r(this.m3v_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.l3v_1 = suspendResult;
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
  var properties_initialized_HttpRedirect_kt_klj746;
  function _init_properties_HttpRedirect_kt__ure7fo() {
    var state = properties_initialized_HttpRedirect_kt_klj746;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRedirect_kt_klj746 = 0;
    try {
      ALLOWED_FOR_REDIRECT = setOf_0([HttpMethod$Companion$getInstance().c2o_1, HttpMethod$Companion$getInstance().h2o_1]);
      LOGGER_3 = KtorSimpleLogger('io.ktor.client.plugins.HttpRedirect');
      HttpResponseRedirectEvent = new EventDefinition();
      var tmp = HttpRedirectConfig$_init_$ref_rhym9t();
      HttpRedirect = createClientPlugin_0('HttpRedirect', tmp, HttpRedirect$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpRedirect_kt_klj746 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_4() {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    return LOGGER_4;
  }
  var LOGGER_4;
  function get_HttpRequestLifecycle() {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    return HttpRequestLifecycle;
  }
  var HttpRequestLifecycle;
  function PipelineContext$proceed$ref$$invokeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.i3w_1 = _this__u8e3s4;
  }
  protoOf(PipelineContext$proceed$ref$$invokeCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            var tmp0 = this.i3w_1.m3w_1;
            this.q8_1 = 1;
            suspendResult = tmp0.s2d(this);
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
  function SetupRequestContext$install$slambda$PipelineContext$proceed$ref(p0) {
    KFunctionImpl.call(this, 9, 1, 23);
    this.m3w_1 = p0;
  }
  protoOf(SetupRequestContext$install$slambda$PipelineContext$proceed$ref).j25 = function ($completion) {
    return (new PipelineContext$proceed$ref$$invokeCOROUTINE$(this, $completion)).y8();
  };
  protoOf(SetupRequestContext$install$slambda$PipelineContext$proceed$ref).l9 = function ($completion) {
    return this.j25($completion);
  };
  function SetupRequestContext$install$slambda$PipelineContext$proceed$ref_0(p0) {
    var i = new SetupRequestContext$install$slambda$PipelineContext$proceed$ref(p0);
    return constructCallableReference(function ($completion) {
      return i.j25($completion);
    }, 0, 9, 23, VOID, [p0]);
  }
  var SetupRequestContext$instance;
  function SetupRequestContext$SetupRequestContext$install$slambda($handler, resultContinuation) {
    this.v3w_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).w3b = function ($this$intercept, it, $completion) {
    return this.x3b($this$intercept, it, $completion).y8();
  };
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.v3w_1(this.w3w_1.n2e_1, SetupRequestContext$install$slambda$PipelineContext$proceed$ref_0(this.w3w_1), this);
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
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).x3b = function ($this$intercept, it, completion) {
    var i = new SetupRequestContext$SetupRequestContext$install$slambda(this.v3w_1, completion);
    i.w3w_1 = $this$intercept;
    i.x3w_1 = it;
    return i;
  };
  function SetupRequestContext$SetupRequestContext$install$slambda_0($handler, resultContinuation) {
    var i = new SetupRequestContext$SetupRequestContext$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.w3b($this$intercept, it, $completion);
    }, 2);
  }
  function SetupRequestContext() {
  }
  protoOf(SetupRequestContext).y3w = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().g3k_1;
    client.y3a_1.r2e(tmp, SetupRequestContext$SetupRequestContext$install$slambda_0(handler, null));
  };
  protoOf(SetupRequestContext).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.y3w(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function attachToClientEngineJob(requestJob, clientEngineJob) {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    var handler = clientEngineJob.p1b(attachToClientEngineJob$lambda(requestJob));
    requestJob.p1b(attachToClientEngineJob$lambda_0(handler));
  }
  function HttpRequestLifecycle$lambda($this$createClientPlugin) {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    $this$createClientPlugin.i3l(SetupRequestContext$instance, HttpRequestLifecycle$lambda$slambda_0($this$createClientPlugin, null));
    return Unit$instance;
  }
  function HttpRequestLifecycle$lambda$slambda($this_createClientPlugin, resultContinuation) {
    this.h3x_1 = $this_createClientPlugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestLifecycle$lambda$slambda).l3x = function (request, proceed, $completion) {
    return this.m3x(request, proceed, $completion).y8();
  };
  protoOf(HttpRequestLifecycle$lambda$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.l3x(tmp_0, isSuspendFunction(tmp_1, 0) ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestLifecycle$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            this.k3x_1 = SupervisorJob(this.i3x_1.h3d_1);
            attachToClientEngineJob(this.k3x_1, ensureNotNull(this.h3x_1.e3l_1.x3a_1.d9(Job$Key$instance)));
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 4;
            this.r8_1 = 3;
            this.i3x_1.h3d_1 = this.k3x_1;
            this.q8_1 = 2;
            suspendResult = this.j3x_1(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.r8_1 = 6;
            this.q8_1 = 5;
            continue $sm;
          case 3:
            this.r8_1 = 4;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              this.k3x_1.e1h(cause);
              throw cause;
            } else {
              throw this.t8_1;
            }

          case 4:
            this.r8_1 = 6;
            var t = this.t8_1;
            this.k3x_1.f1h();
            throw t;
          case 5:
            this.r8_1 = 6;
            this.k3x_1.f1h();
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
  protoOf(HttpRequestLifecycle$lambda$slambda).m3x = function (request, proceed, completion) {
    var i = new HttpRequestLifecycle$lambda$slambda(this.h3x_1, completion);
    i.i3x_1 = request;
    i.j3x_1 = proceed;
    return i;
  };
  function HttpRequestLifecycle$lambda$slambda_0($this_createClientPlugin, resultContinuation) {
    var i = new HttpRequestLifecycle$lambda$slambda($this_createClientPlugin, resultContinuation);
    return constructCallableReference(function (request, proceed, $completion) {
      return i.l3x(request, proceed, $completion);
    }, 2);
  }
  function attachToClientEngineJob$lambda($requestJob) {
    return function (cause) {
      if (!(cause == null)) {
        // Inline function 'io.ktor.util.logging.trace' call
        var this_0 = get_LOGGER_4();
        if (get_isTraceEnabled(this_0)) {
          var tmp$ret$1 = 'Cancelling request because engine Job failed with error';
          this_0.n2f(tmp$ret$1, cause);
        }
        cancel_2($requestJob, 'Engine failed', cause);
      } else {
        get_LOGGER_4().m2f('Cancelling request because engine Job completed');
        $requestJob.f1h();
      }
      return Unit$instance;
    };
  }
  function attachToClientEngineJob$lambda_0($handler) {
    return function (it) {
      $handler.y1d();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpRequestLifecycle_kt_3hmcrf;
  function _init_properties_HttpRequestLifecycle_kt__jgkmfx() {
    var state = properties_initialized_HttpRequestLifecycle_kt_3hmcrf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 0;
    try {
      LOGGER_4 = KtorSimpleLogger('io.ktor.client.plugins.HttpRequestLifecycle');
      HttpRequestLifecycle = createClientPlugin('RequestLifecycle', HttpRequestLifecycle$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_5() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return LOGGER_5;
  }
  var LOGGER_5;
  function get_HttpRequestRetryEvent() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return HttpRequestRetryEvent;
  }
  var HttpRequestRetryEvent;
  var HttpRequestRetry;
  function get_MaxRetriesPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return MaxRetriesPerRequestAttributeKey;
  }
  var MaxRetriesPerRequestAttributeKey;
  function get_ShouldRetryPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ShouldRetryPerRequestAttributeKey;
  }
  var ShouldRetryPerRequestAttributeKey;
  function get_ShouldRetryOnExceptionPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ShouldRetryOnExceptionPerRequestAttributeKey;
  }
  var ShouldRetryOnExceptionPerRequestAttributeKey;
  function get_ModifyRequestPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ModifyRequestPerRequestAttributeKey;
  }
  var ModifyRequestPerRequestAttributeKey;
  function get_RetryDelayPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return RetryDelayPerRequestAttributeKey;
  }
  var RetryDelayPerRequestAttributeKey;
  function HttpRetryEventData(request, retryCount, response, cause) {
    this.n3x_1 = request;
    this.o3x_1 = retryCount;
    this.p3x_1 = response;
    this.q3x_1 = cause;
  }
  function HttpRequestRetryConfig$randomMs($this, randomizationMs) {
    return equalsLong(randomizationMs, new Long(0, 0)) ? new Long(0, 0) : Random$Default$getInstance().yi(randomizationMs);
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).a3y = function (it, $completion) {
    return this.b3y(it, $completion).y8();
  };
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.a3y(tmp instanceof Long ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = delay(this.z3x_1, this);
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
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).b3y = function (it, completion) {
    var i = new HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(completion);
    i.z3x_1 = it;
    return i;
  };
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda_0(resultContinuation) {
    var i = new HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.a3y(it, $completion);
    }, 1);
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$modifyRequest$lambda(_this__u8e3s4, it) {
    return Unit$instance;
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnException$lambda($retryOnTimeout) {
    return function ($this$retryOnExceptionIf, _unused_var__etf5q3, cause) {
      var tmp;
      if (isTimeoutException(cause)) {
        tmp = $retryOnTimeout;
      } else {
        if (cause instanceof CancellationException) {
          tmp = false;
        } else {
          tmp = true;
        }
      }
      return tmp;
    };
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnServerErrors$lambda($this$retryIf, _unused_var__etf5q3, response) {
    // Inline function 'kotlin.let' call
    var it = response.y3e().a2r_1;
    return 500 <= it ? it <= 599 : false;
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delayMillis$lambda($respectRetryAfterHeader, $block) {
    return function (_this__u8e3s4, it) {
      var tmp;
      if ($respectRetryAfterHeader) {
        var tmp0_safe_receiver = _this__u8e3s4.d3y_1;
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.b2o();
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.qd('Retry-After');
        var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : toLongOrNull(tmp2_safe_receiver);
        var tmp_0;
        if (tmp3_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.Long.times' call
          tmp_0 = multiply(tmp3_safe_receiver, fromInt(1000));
        }
        var retryAfter = tmp_0;
        var tmp0 = $block(_this__u8e3s4, it);
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = retryAfter == null ? new Long(0, 0) : retryAfter;
        tmp = compare(tmp0, b) >= 0 ? tmp0 : b;
      } else {
        tmp = $block(_this__u8e3s4, it);
      }
      return tmp;
    };
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$exponentialDelay$lambda($base, $baseDelayMs, $maxDelayMs, this$0, $randomizationMs) {
    return function ($this$delayMillis, retry) {
      var tmp0 = $base;
      // Inline function 'kotlin.math.pow' call
      var n = retry - 1 | 0;
      var tmp$ret$0 = Math.pow(tmp0, n);
      var tmp0_0 = numberToLong(tmp$ret$0 * toNumber($baseDelayMs));
      // Inline function 'kotlin.comparisons.minOf' call
      var b = $maxDelayMs;
      var delay = compare(tmp0_0, b) <= 0 ? tmp0_0 : b;
      return add(delay, HttpRequestRetryConfig$randomMs(this$0, $randomizationMs));
    };
  }
  function HttpRequestRetryConfig() {
    this.i3y_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda_0(null);
    this.j3y_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$modifyRequest$lambda;
    this.k3y_1 = 0;
    this.l3y(3);
    this.m3y();
  }
  protoOf(HttpRequestRetryConfig).n3y = function () {
    var tmp = this.f3y_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('shouldRetry');
    }
  };
  protoOf(HttpRequestRetryConfig).o3y = function () {
    var tmp = this.g3y_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('shouldRetryOnException');
    }
  };
  protoOf(HttpRequestRetryConfig).p3y = function () {
    var tmp = this.h3y_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('delayMillis');
    }
  };
  protoOf(HttpRequestRetryConfig).q3y = function (maxRetries, block) {
    if (!(maxRetries === -1))
      this.k3y_1 = maxRetries;
    this.f3y_1 = block;
  };
  protoOf(HttpRequestRetryConfig).r3y = function (maxRetries, block) {
    if (!(maxRetries === -1))
      this.k3y_1 = maxRetries;
    this.g3y_1 = block;
  };
  protoOf(HttpRequestRetryConfig).s3y = function (maxRetries, retryOnTimeout) {
    this.r3y(maxRetries, HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnException$lambda(retryOnTimeout));
  };
  protoOf(HttpRequestRetryConfig).t3y = function (maxRetries, retryOnTimeout, $super) {
    maxRetries = maxRetries === VOID ? -1 : maxRetries;
    retryOnTimeout = retryOnTimeout === VOID ? false : retryOnTimeout;
    var tmp;
    if ($super === VOID) {
      this.s3y(maxRetries, retryOnTimeout);
      tmp = Unit$instance;
    } else {
      tmp = $super.s3y.call(this, maxRetries, retryOnTimeout);
    }
    return tmp;
  };
  protoOf(HttpRequestRetryConfig).u3y = function (maxRetries) {
    this.q3y(maxRetries, HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnServerErrors$lambda);
  };
  protoOf(HttpRequestRetryConfig).l3y = function (maxRetries) {
    this.u3y(maxRetries);
    this.t3y(maxRetries);
  };
  protoOf(HttpRequestRetryConfig).v3y = function (respectRetryAfterHeader, block) {
    this.h3y_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$delayMillis$lambda(respectRetryAfterHeader, block);
  };
  protoOf(HttpRequestRetryConfig).w3y = function (base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader) {
    // Inline function 'kotlin.check' call
    if (!(base > 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(compare(baseDelayMs, new Long(0, 0)) > 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(compare(maxDelayMs, new Long(0, 0)) > 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(compare(randomizationMs, new Long(0, 0)) >= 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    this.v3y(respectRetryAfterHeader, HttpRequestRetryConfig$HttpRequestRetryConfig$exponentialDelay$lambda(base, baseDelayMs, maxDelayMs, this, randomizationMs));
  };
  protoOf(HttpRequestRetryConfig).m3y = function (base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader, $super) {
    base = base === VOID ? 2.0 : base;
    baseDelayMs = baseDelayMs === VOID ? new Long(1000, 0) : baseDelayMs;
    maxDelayMs = maxDelayMs === VOID ? new Long(60000, 0) : maxDelayMs;
    randomizationMs = randomizationMs === VOID ? new Long(1000, 0) : randomizationMs;
    respectRetryAfterHeader = respectRetryAfterHeader === VOID ? true : respectRetryAfterHeader;
    var tmp;
    if ($super === VOID) {
      this.w3y(base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader);
      tmp = Unit$instance;
    } else {
      tmp = $super.w3y.call(this, base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader);
    }
    return tmp;
  };
  function HttpRetryShouldRetryContext(retryCount) {
    this.x3y_1 = retryCount;
  }
  function HttpRetryDelayContext(request, response, cause) {
    this.c3y_1 = request;
    this.d3y_1 = response;
    this.e3y_1 = cause;
  }
  function HttpRetryModifyRequestContext(request, response, cause, retryCount) {
    this.y3y_1 = request;
    this.z3y_1 = response;
    this.a3z_1 = cause;
    this.b3z_1 = retryCount;
  }
  function throwOnInvalidResponseBody(_this__u8e3s4, $completion) {
    return (new $throwOnInvalidResponseBodyCOROUTINE$(_this__u8e3s4, $completion)).y8();
  }
  function isTimeoutException(_this__u8e3s4) {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    var exception = unwrapCancellationException(_this__u8e3s4);
    var tmp;
    var tmp_0;
    if (exception instanceof HttpRequestTimeoutException) {
      tmp_0 = true;
    } else {
      tmp_0 = exception instanceof ConnectTimeoutException;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = exception instanceof SocketTimeoutException;
    }
    return tmp;
  }
  function HttpRequestRetryConfig$_init_$ref_mqbboi() {
    return constructCallableReference(function () {
      return new HttpRequestRetryConfig();
    }, 0, 0, 24, '<init>');
  }
  function HttpRequestRetry$lambda($this$createClientPlugin) {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    var shouldRetry = $this$createClientPlugin.f3l_1.n3y();
    var shouldRetryOnException = $this$createClientPlugin.f3l_1.o3y();
    var delayMillis = $this$createClientPlugin.f3l_1.p3y();
    var delay = $this$createClientPlugin.f3l_1.i3y_1;
    var maxRetries = $this$createClientPlugin.f3l_1.k3y_1;
    var modifyRequest = $this$createClientPlugin.f3l_1.j3y_1;
    $this$createClientPlugin.o3z(HttpRequestRetry$lambda$slambda_0(maxRetries, null));
    $this$createClientPlugin.i3l(Send$instance, HttpRequestRetry$lambda$slambda_2(shouldRetry, shouldRetryOnException, maxRetries, delayMillis, modifyRequest, $this$createClientPlugin, delay, null));
    return Unit$instance;
  }
  function HttpRequestRetry$lambda$prepareRequest$lambda($subRequest) {
    return function (cause) {
      var tmp = $subRequest.h3d_1;
      var subRequestJob = isInterface(tmp, CompletableJob) ? tmp : THROW_CCE();
      if (cause == null) {
        subRequestJob.f1h();
      } else {
        subRequestJob.e1h(cause);
      }
      return Unit$instance;
    };
  }
  function invoke$shouldRetry(retryCount, maxRetries, shouldRetry, call) {
    return retryCount < maxRetries && shouldRetry(new HttpRetryShouldRetryContext(retryCount + 1 | 0), call.r3e(), call.d3c());
  }
  function invoke$shouldRetryOnException(retryCount, maxRetries, shouldRetry, subRequest, cause) {
    return retryCount < maxRetries && shouldRetry(new HttpRetryShouldRetryContext(retryCount + 1 | 0), subRequest, cause);
  }
  function invoke$prepareRequest(request) {
    var subRequest = (new HttpRequestBuilder()).p3z(request);
    request.h3d_1.p1b(HttpRequestRetry$lambda$prepareRequest$lambda(subRequest));
    return subRequest;
  }
  function HttpRequestRetry$lambda$slambda($maxRetries, resultContinuation) {
    this.y3z_1 = $maxRetries;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetry$lambda$slambda).c40 = function ($this$onRequest, request, _unused_var__etf5q3, $completion) {
    return this.d40($this$onRequest, request, _unused_var__etf5q3, $completion).y8();
  };
  protoOf(HttpRequestRetry$lambda$slambda).e40 = function (p1, p2, p3, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof OnRequestContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    var tmp_2 = tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE();
    var tmp_3 = ensureNotNull(p3);
    return this.c40(tmp_0, tmp_2, tmp_3, $completion);
  };
  protoOf(HttpRequestRetry$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
          var tmp0_elvis_lhs = this.a40_1.i3d_1.q28(get_MaxRetriesPerRequestAttributeKey());
          var maxRetriesValue = tmp0_elvis_lhs == null ? this.y3z_1 : tmp0_elvis_lhs;
          this.a40_1.i3d_1.s28(get_MaxRetriesPerRequestAttributeKey(), maxRetriesValue);
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpRequestRetry$lambda$slambda).d40 = function ($this$onRequest, request, _unused_var__etf5q3, completion) {
    var i = new HttpRequestRetry$lambda$slambda(this.y3z_1, completion);
    i.z3z_1 = $this$onRequest;
    i.a40_1 = request;
    i.b40_1 = _unused_var__etf5q3;
    return i;
  };
  function HttpRequestRetry$lambda$slambda_0($maxRetries, resultContinuation) {
    var i = new HttpRequestRetry$lambda$slambda($maxRetries, resultContinuation);
    return constructCallableReference(function ($this$onRequest, request, _unused_var__etf5q3, $completion) {
      return i.c40($this$onRequest, request, _unused_var__etf5q3, $completion);
    }, 3);
  }
  function HttpRequestRetry$lambda$slambda_1($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation) {
    this.n40_1 = $shouldRetry;
    this.o40_1 = $shouldRetryOnException;
    this.p40_1 = $maxRetries;
    this.q40_1 = $delayMillis;
    this.r40_1 = $modifyRequest;
    this.s40_1 = $this_createClientPlugin;
    this.t40_1 = $delay;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetry$lambda$slambda_1).o3r = function ($this$on, request, $completion) {
    return this.p3r($this$on, request, $completion).y8();
  };
  protoOf(HttpRequestRetry$lambda$slambda_1).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.o3r(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestRetry$lambda$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 8;
            this.x40_1 = 0;
            var tmp0_elvis_lhs = this.v40_1.i3d_1.q28(get_ShouldRetryPerRequestAttributeKey());
            this.e41_1 = tmp0_elvis_lhs == null ? this.n40_1 : tmp0_elvis_lhs;
            var tmp1_elvis_lhs = this.v40_1.i3d_1.q28(get_ShouldRetryOnExceptionPerRequestAttributeKey());
            this.c41_1 = tmp1_elvis_lhs == null ? this.o40_1 : tmp1_elvis_lhs;
            var tmp2_elvis_lhs = this.v40_1.i3d_1.q28(get_MaxRetriesPerRequestAttributeKey());
            this.d41_1 = tmp2_elvis_lhs == null ? this.p40_1 : tmp2_elvis_lhs;
            var tmp3_elvis_lhs = this.v40_1.i3d_1.q28(get_RetryDelayPerRequestAttributeKey());
            this.y40_1 = tmp3_elvis_lhs == null ? this.q40_1 : tmp3_elvis_lhs;
            var tmp4_elvis_lhs = this.v40_1.i3d_1.q28(get_ModifyRequestPerRequestAttributeKey());
            this.f41_1 = tmp4_elvis_lhs == null ? this.r40_1 : tmp4_elvis_lhs;
            this.z40_1 = null;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.q8_1 = 9;
              continue $sm;
            }

            this.b41_1 = invoke$prepareRequest(this.v40_1);
            this.r8_1 = 5;
            if (!(this.z40_1 == null)) {
              var modifyRequestContext = new HttpRetryModifyRequestContext(this.v40_1, this.z40_1.p3x_1, this.z40_1.q3x_1, this.z40_1.o3x_1);
              this.f41_1(modifyRequestContext, this.b41_1);
            }

            this.q8_1 = 2;
            suspendResult = this.u40_1.s3r(this.b41_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.w40_1 = suspendResult;
            if (!invoke$shouldRetry(this.x40_1, this.d41_1, this.e41_1, this.w40_1)) {
              this.q8_1 = 4;
              suspendResult = throwOnInvalidResponseBody(this.w40_1.d3c(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 3;
              continue $sm;
            }

          case 3:
            this.x40_1 = this.x40_1 + 1 | 0;
            this.a41_1 = new HttpRetryEventData(this.b41_1, this.x40_1, this.w40_1.d3c(), null);
            this.r8_1 = 8;
            this.q8_1 = 6;
            continue $sm;
          case 4:
            this.r8_1 = 8;
            this.q8_1 = 9;
            continue $sm;
          case 5:
            this.r8_1 = 8;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              if (!invoke$shouldRetryOnException(this.x40_1, this.d41_1, this.c41_1, this.b41_1, cause)) {
                throw cause;
              }
              this.x40_1 = this.x40_1 + 1 | 0;
              this.a41_1 = new HttpRetryEventData(this.b41_1, this.x40_1, null, cause);
              this.q8_1 = 6;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 6:
            this.r8_1 = 8;
            var retryData = this.a41_1;
            this.z40_1 = retryData;
            this.s40_1.e3l_1.e3b_1.z2v(get_HttpRequestRetryEvent(), this.z40_1);
            var delayContext = new HttpRetryDelayContext(this.z40_1.n3x_1, this.z40_1.p3x_1, this.z40_1.q3x_1);
            this.q8_1 = 7;
            suspendResult = this.t40_1(this.y40_1(delayContext, this.x40_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            var this_0 = get_LOGGER_5();
            if (get_isTraceEnabled(this_0)) {
              this_0.m2f('Retrying request ' + this.v40_1.d3d_1.toString() + ' attempt: ' + this.x40_1);
            }

            this.q8_1 = 1;
            continue $sm;
          case 8:
            throw this.t8_1;
          case 9:
            return this.w40_1;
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
  protoOf(HttpRequestRetry$lambda$slambda_1).p3r = function ($this$on, request, completion) {
    var i = new HttpRequestRetry$lambda$slambda_1(this.n40_1, this.o40_1, this.p40_1, this.q40_1, this.r40_1, this.s40_1, this.t40_1, completion);
    i.u40_1 = $this$on;
    i.v40_1 = request;
    return i;
  };
  function HttpRequestRetry$lambda$slambda_2($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation) {
    var i = new HttpRequestRetry$lambda$slambda_1($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.o3r($this$on, request, $completion);
    }, 2);
  }
  function $throwOnInvalidResponseBodyCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k3z_1 = _this__u8e3s4;
  }
  protoOf($throwOnInvalidResponseBodyCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            if (get_isSaved(this.k3z_1)) {
              this.l3z_1 = this.k3z_1.x3e();
              this.q8_1 = 1;
              continue $sm;
            } else {
              this.m3z_1 = false;
              this.q8_1 = 4;
              continue $sm;
            }

          case 1:
            this.r8_1 = 5;
            this.q8_1 = 2;
            suspendResult = this.l3z_1.v1x(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.n3z_1 = suspendResult;
            this.r8_1 = 6;
            this.q8_1 = 3;
            continue $sm;
          case 3:
            var tmp_0 = this.n3z_1;
            this.r8_1 = 6;
            var this_0 = this.l3z_1;
            var tmp_1;
            try {
              cancel_1(this_0);
              tmp_1 = Result$__init__impl__6qmjmw(Unit$instance);
            } catch ($p) {
              var tmp_2;
              if ($p instanceof Error) {
                var e = $p;
                tmp_2 = Result$__init__impl__6qmjmw(createFailure(e));
              } else {
                throw $p;
              }
              tmp_1 = tmp_2;
            }

            var this_1 = tmp_1;
            var tmp0_safe_receiver = Result$exceptionOrNull_impl_zaq091(this_1);
            if (tmp0_safe_receiver == null)
              null;
            else {
              get_LOGGER_5().l2f('Failed to close response body channel', tmp0_safe_receiver);
            }

            this.m3z_1 = tmp_0;
            this.q8_1 = 4;
            continue $sm;
          case 4:
            return this.m3z_1;
          case 5:
            this.r8_1 = 6;
            var t = this.t8_1;
            var this_2 = this.l3z_1;
            var tmp_3;
            try {
              cancel_1(this_2);
              tmp_3 = Result$__init__impl__6qmjmw(Unit$instance);
            } catch ($p_0) {
              var tmp_4;
              if ($p_0 instanceof Error) {
                var e_0 = $p_0;
                tmp_4 = Result$__init__impl__6qmjmw(createFailure(e_0));
              } else {
                throw $p_0;
              }
              tmp_3 = tmp_4;
            }

            var this_3 = tmp_3;
            var tmp0_safe_receiver_0 = Result$exceptionOrNull_impl_zaq091(this_3);
            if (tmp0_safe_receiver_0 == null)
              null;
            else {
              get_LOGGER_5().l2f('Failed to close response body channel', tmp0_safe_receiver_0);
            }

            throw t;
          case 6:
            throw this.t8_1;
        }
      } catch ($p_1) {
        var e_1 = $p_1;
        if (this.r8_1 === 6) {
          throw e_1;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e_1;
        }
      }
     while (true);
  };
  var properties_initialized_HttpRequestRetry_kt_jcpv6l;
  function _init_properties_HttpRequestRetry_kt__h4xjtt() {
    var state = properties_initialized_HttpRequestRetry_kt_jcpv6l;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequestRetry_kt_jcpv6l = 0;
    try {
      LOGGER_5 = KtorSimpleLogger('io.ktor.client.plugins.HttpRequestRetry');
      HttpRequestRetryEvent = new EventDefinition();
      var tmp = HttpRequestRetryConfig$_init_$ref_mqbboi();
      HttpRequestRetry = createClientPlugin_0('RetryFeature', tmp, HttpRequestRetry$lambda);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'MaxRetriesPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_0 = PrimitiveClasses$getInstance().sb();
      var tmp_1 = !(null == null) && typeof null === 'number';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_2;
      try {
        tmp_2 = createKType(PrimitiveClasses$getInstance().sb(), arrayOf([]), false);
      } catch ($p) {
        var tmp_3;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_3 = null;
        } else {
          throw $p;
        }
        tmp_2 = tmp_3;
      }
      var tmp$ret$2 = tmp_2;
      var tmp$ret$1 = new TypeInfo(tmp_0, tmp_1, tmp$ret$2);
      MaxRetriesPerRequestAttributeKey = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'ShouldRetryPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_4 = PrimitiveClasses$getInstance().functionClass(3);
      var tmp_5 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_6;
      try {
        tmp_6 = createKType(PrimitiveClasses$getInstance().functionClass(3), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryShouldRetryContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequest_0), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpResponse), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().pb(), arrayOf([]), false))]), false);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_7 = null;
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp$ret$2_0 = tmp_6;
      var tmp$ret$1_0 = new TypeInfo(tmp_4, tmp_5, tmp$ret$2_0);
      ShouldRetryPerRequestAttributeKey = new AttributeKey(name_0, tmp$ret$1_0);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_1 = 'ShouldRetryOnExceptionPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_8 = PrimitiveClasses$getInstance().functionClass(3);
      var tmp_9 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_10;
      try {
        tmp_10 = createKType(PrimitiveClasses$getInstance().functionClass(3), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryShouldRetryContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequestBuilder), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().yb(), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().pb(), arrayOf([]), false))]), false);
      } catch ($p_1) {
        var tmp_11;
        if ($p_1 instanceof Error) {
          var _unused_var__etf5q3_1 = $p_1;
          tmp_11 = null;
        } else {
          throw $p_1;
        }
        tmp_10 = tmp_11;
      }
      var tmp$ret$2_1 = tmp_10;
      var tmp$ret$1_1 = new TypeInfo(tmp_8, tmp_9, tmp$ret$2_1);
      ShouldRetryOnExceptionPerRequestAttributeKey = new AttributeKey(name_1, tmp$ret$1_1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_2 = 'ModifyRequestPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_12 = PrimitiveClasses$getInstance().functionClass(2);
      var tmp_13 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_14;
      try {
        tmp_14 = createKType(PrimitiveClasses$getInstance().functionClass(2), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryModifyRequestContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequestBuilder), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(Unit), arrayOf([]), false))]), false);
      } catch ($p_2) {
        var tmp_15;
        if ($p_2 instanceof Error) {
          var _unused_var__etf5q3_2 = $p_2;
          tmp_15 = null;
        } else {
          throw $p_2;
        }
        tmp_14 = tmp_15;
      }
      var tmp$ret$2_2 = tmp_14;
      var tmp$ret$1_2 = new TypeInfo(tmp_12, tmp_13, tmp$ret$2_2);
      ModifyRequestPerRequestAttributeKey = new AttributeKey(name_2, tmp$ret$1_2);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_3 = 'RetryDelayPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_16 = PrimitiveClasses$getInstance().functionClass(2);
      var tmp_17 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_18;
      try {
        tmp_18 = createKType(PrimitiveClasses$getInstance().functionClass(2), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryDelayContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().sb(), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().tb(), arrayOf([]), false))]), false);
      } catch ($p_3) {
        var tmp_19;
        if ($p_3 instanceof Error) {
          var _unused_var__etf5q3_3 = $p_3;
          tmp_19 = null;
        } else {
          throw $p_3;
        }
        tmp_18 = tmp_19;
      }
      var tmp$ret$2_3 = tmp_18;
      var tmp$ret$1_3 = new TypeInfo(tmp_16, tmp_17, tmp$ret$2_3);
      RetryDelayPerRequestAttributeKey = new AttributeKey(name_3, tmp$ret$1_3);
    } catch ($p_4) {
      var reason = $p_4;
      properties_initialized_HttpRequestRetry_kt_jcpv6l = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpSend$Plugin$instance;
  function HttpSend$Plugin$getInstance() {
    HttpSend$static_init();
    return HttpSend$Plugin$instance;
  }
  function HttpSend$Plugin$HttpSend$Plugin$install$slambda($plugin, $scope, resultContinuation) {
    this.o41_1 = $plugin;
    this.p41_1 = $scope;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).w3b = function ($this$intercept, content, $completion) {
    return this.x3b($this$intercept, content, $completion).y8();
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            if (!(this.r41_1 instanceof OutgoingContent)) {
              var message = trimMargin('\n|Fail to prepare request body for sending. \n|The body type is: ' + toString(getKClassFromExpression(this.r41_1)) + ', with Content-Type: ' + toString_0(contentType(this.q41_1.n2e_1)) + '.\n|\n|If you expect serialized body, please check that you have installed the corresponding plugin(like `ContentNegotiation`) and set `Content-Type` header.');
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }

            var tmp0 = this.q41_1.n2e_1;
            var body = this.r41_1;
            if (body == null) {
              tmp0.g3d_1 = NullBody$instance;
              var tmp_0 = getKClass(OutgoingContent);
              var tmp_1 = null instanceof OutgoingContent;
              var tmp_2;
              try {
                tmp_2 = createKType(getKClass(OutgoingContent), arrayOf([]), false);
              } catch ($p) {
                var tmp_3;
                if ($p instanceof Error) {
                  var _unused_var__etf5q3 = $p;
                  tmp_3 = null;
                } else {
                  throw $p;
                }
                tmp_2 = tmp_3;
              }
              tmp0.z3i(new TypeInfo(tmp_0, tmp_1, tmp_2));
            } else {
              if (body instanceof OutgoingContent) {
                tmp0.g3d_1 = body;
                tmp0.z3i(null);
              } else {
                tmp0.g3d_1 = body;
                var tmp_4 = getKClass(OutgoingContent);
                var tmp_5 = null instanceof OutgoingContent;
                var tmp_6;
                try {
                  tmp_6 = createKType(getKClass(OutgoingContent), arrayOf([]), false);
                } catch ($p_0) {
                  var tmp_7;
                  if ($p_0 instanceof Error) {
                    var _unused_var__etf5q3_0 = $p_0;
                    tmp_7 = null;
                  } else {
                    throw $p_0;
                  }
                  tmp_6 = tmp_7;
                }
                tmp0.z3i(new TypeInfo(tmp_4, tmp_5, tmp_6));
              }
            }

            var maxRetries = this.q41_1.n2e_1.i3d_1.q28(get_MaxRetriesPerRequestAttributeKey());
            var tmp_8;
            if (!(maxRetries == null) && maxRetries >= this.o41_1.s41_1) {
              var tmp_9;
              if (maxRetries < 2147483647) {
                tmp_9 = maxRetries + 1 | 0;
              } else {
                tmp_9 = maxRetries;
              }
              tmp_8 = tmp_9;
            } else {
              tmp_8 = this.o41_1.s41_1;
            }

            var maxSendCount = tmp_8;
            var realSender = new HttpSend$DefaultSender(maxSendCount, this.p41_1);
            var interceptedSender = realSender;
            var _iterator__ex2g4s = reversed(this.o41_1.t41_1).t();
            while (_iterator__ex2g4s.u()) {
              var interceptor = _iterator__ex2g4s.v();
              interceptedSender = new HttpSend$InterceptedSender(interceptor, interceptedSender);
            }

            this.q8_1 = 1;
            suspendResult = interceptedSender.u41(this.q41_1.n2e_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var call = suspendResult;
            this.q8_1 = 2;
            suspendResult = this.q41_1.r2d(call, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.t8_1;
        }
      } catch ($p_1) {
        var e = $p_1;
        if (this.r8_1 === 3) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).x3b = function ($this$intercept, content, completion) {
    var i = new HttpSend$Plugin$HttpSend$Plugin$install$slambda(this.o41_1, this.p41_1, completion);
    i.q41_1 = $this$intercept;
    i.r41_1 = content;
    return i;
  };
  function HttpSend$Plugin$HttpSend$Plugin$install$slambda_0($plugin, $scope, resultContinuation) {
    var i = new HttpSend$Plugin$HttpSend$Plugin$install$slambda($plugin, $scope, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.w3b($this$intercept, content, $completion);
    }, 2);
  }
  function HttpSend$DefaultSender$$executeCOROUTINE$(_this__u8e3s4, requestBuilder, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.d42_1 = _this__u8e3s4;
    this.e42_1 = requestBuilder;
  }
  protoOf(HttpSend$DefaultSender$$executeCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            var tmp0_safe_receiver = this.d42_1.i42_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              cancel(tmp0_safe_receiver);
            }

            if (this.d42_1.h42_1 >= this.d42_1.f42_1) {
              throw new SendCountExceedException('Max send count ' + this.d42_1.f42_1 + ' exceeded. Consider increasing the property ' + 'maxSendCount if more is required.');
            }

            var _unary__edvuaz = this.d42_1.h42_1;
            this.d42_1.h42_1 = _unary__edvuaz + 1 | 0;
            this.q8_1 = 1;
            suspendResult = this.d42_1.g42_1.a3b_1.m2e(this.e42_1, this.e42_1.g3d_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var sendResult = suspendResult;
            var tmp1_elvis_lhs = sendResult instanceof HttpClientCall ? sendResult : null;
            var tmp_0;
            if (tmp1_elvis_lhs == null) {
              var message = 'Failed to execute send pipeline. Expected [HttpClientCall], but received ' + toString(sendResult);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              tmp_0 = tmp1_elvis_lhs;
            }

            var call = tmp_0;
            this.d42_1.i42_1 = call;
            return call;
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
  var HttpSend$static_init_state;
  function HttpSend$static_init() {
    var state = HttpSend$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpSend);
    }
    HttpSend$static_init_state = 0;
    try {
      if (HttpSend$Plugin$instance == null)
        new HttpSend$Plugin();
    } catch ($p) {
      var reason = $p;
      HttpSend$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpSend$Config() {
    this.j42_1 = 20;
  }
  function HttpSend$Plugin() {
    HttpSend$Plugin$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'HttpSend';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(HttpSend);
    var tmp_0 = null instanceof HttpSend;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(HttpSend), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.k42_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(HttpSend$Plugin).m1 = function () {
    return this.k42_1;
  };
  protoOf(HttpSend$Plugin).l42 = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new HttpSend$Config();
    block(this_0);
    var config = this_0;
    return new HttpSend(config.j42_1);
  };
  protoOf(HttpSend$Plugin).i3e = function (block) {
    return this.l42(block);
  };
  protoOf(HttpSend$Plugin).m42 = function (plugin, scope) {
    var tmp = HttpRequestPipeline$Phases$getInstance().k3k_1;
    scope.y3a_1.r2e(tmp, HttpSend$Plugin$HttpSend$Plugin$install$slambda_0(plugin, scope, null));
  };
  protoOf(HttpSend$Plugin).j3e = function (plugin, scope) {
    return this.m42(plugin instanceof HttpSend ? plugin : THROW_CCE(), scope);
  };
  function HttpSend$InterceptedSender(interceptor, nextSender) {
    this.n42_1 = interceptor;
    this.o42_1 = nextSender;
  }
  protoOf(HttpSend$InterceptedSender).u41 = function (requestBuilder, $completion) {
    return this.n42_1(this.o42_1, requestBuilder, $completion);
  };
  function HttpSend$DefaultSender(maxSendCount, client) {
    this.f42_1 = maxSendCount;
    this.g42_1 = client;
    this.h42_1 = 0;
    this.i42_1 = null;
  }
  protoOf(HttpSend$DefaultSender).u41 = function (requestBuilder, $completion) {
    return (new HttpSend$DefaultSender$$executeCOROUTINE$(this, requestBuilder, $completion)).y8();
  };
  function HttpSend(maxSendCount) {
    HttpSend$Plugin$getInstance();
    maxSendCount = maxSendCount === VOID ? 20 : maxSendCount;
    HttpSend$static_init();
    this.s41_1 = maxSendCount;
    // Inline function 'kotlin.collections.mutableListOf' call
    this.t41_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(HttpSend).p42 = function (block) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.t41_1.c1(block);
  };
  function Sender() {
  }
  function SendCountExceedException(message) {
    IllegalStateException$IllegalStateException_init_$Init$_0(message, this);
    captureStack(this, SendCountExceedException);
  }
  function get_LOGGER_6() {
    _init_properties_HttpTimeout_kt__pucqrr();
    return LOGGER_6;
  }
  var LOGGER_6;
  var HttpTimeout;
  function timeout(_this__u8e3s4, block) {
    _init_properties_HttpTimeout_kt__pucqrr();
    // Inline function 'kotlin.apply' call
    var this_0 = HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
    block(this_0);
    return _this__u8e3s4.q42(HttpTimeoutCapability$instance, this_0);
  }
  var HttpTimeoutConfig$Companion$instance;
  function HttpTimeoutConfig$Companion$getInstance() {
    HttpTimeoutConfig$static_init();
    return HttpTimeoutConfig$Companion$instance;
  }
  var HttpTimeoutConfig$static_init_state;
  function HttpTimeoutConfig$static_init() {
    var state = HttpTimeoutConfig$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpTimeoutConfig);
    }
    HttpTimeoutConfig$static_init_state = 0;
    try {
      if (HttpTimeoutConfig$Companion$instance == null)
        new HttpTimeoutConfig$Companion();
    } catch ($p) {
      var reason = $p;
      HttpTimeoutConfig$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpTimeoutConfig$HttpTimeoutConfig_init_$Init$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, $this) {
    requestTimeoutMillis = requestTimeoutMillis === VOID ? null : requestTimeoutMillis;
    connectTimeoutMillis = connectTimeoutMillis === VOID ? null : connectTimeoutMillis;
    socketTimeoutMillis = socketTimeoutMillis === VOID ? null : socketTimeoutMillis;
    HttpTimeoutConfig$static_init();
    HttpTimeoutConfig.call($this);
    $this.u42(requestTimeoutMillis);
    $this.v42(connectTimeoutMillis);
    $this.w42(socketTimeoutMillis);
    return $this;
  }
  function HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis) {
    return HttpTimeoutConfig$HttpTimeoutConfig_init_$Init$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, objectCreate(protoOf(HttpTimeoutConfig)));
  }
  function HttpTimeoutConfig$checkTimeoutValue($this, value) {
    // Inline function 'kotlin.require' call
    if (!(value == null || compare(value, new Long(0, 0)) > 0)) {
      var message = 'Only positive timeout values are allowed, for infinite timeout use HttpTimeoutConfig.INFINITE_TIMEOUT_MS';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return value;
  }
  function HttpTimeoutConfig$Companion() {
    HttpTimeoutConfig$Companion$instance = this;
    this.x42_1 = new Long(-1, 2147483647);
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'TimeoutConfiguration';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(HttpTimeoutConfig);
    var tmp_0 = null instanceof HttpTimeoutConfig;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(HttpTimeoutConfig), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.y42_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(HttpTimeoutConfig).u42 = function (value) {
    this.r42_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).z42 = function () {
    return this.r42_1;
  };
  protoOf(HttpTimeoutConfig).v42 = function (value) {
    this.s42_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).a43 = function () {
    return this.s42_1;
  };
  protoOf(HttpTimeoutConfig).w42 = function (value) {
    this.t42_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).b43 = function () {
    return this.t42_1;
  };
  protoOf(HttpTimeoutConfig).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof HttpTimeoutConfig))
      THROW_CCE();
    if (!equals(this.r42_1, other.r42_1))
      return false;
    if (!equals(this.s42_1, other.s42_1))
      return false;
    if (!equals(this.t42_1, other.t42_1))
      return false;
    return true;
  };
  protoOf(HttpTimeoutConfig).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.r42_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var result = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    var tmp = imul(31, result);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.s42_1;
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    result = tmp + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    var tmp_0 = imul(31, result);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_1 = this.t42_1;
    var tmp1_elvis_lhs_1 = tmp0_safe_receiver_1 == null ? null : hashCode(tmp0_safe_receiver_1);
    result = tmp_0 + (tmp1_elvis_lhs_1 == null ? 0 : tmp1_elvis_lhs_1) | 0;
    return result;
  };
  function HttpTimeoutConfig() {
    HttpTimeoutConfig$Companion$getInstance();
    HttpTimeoutConfig$static_init();
    this.r42_1 = new Long(0, 0);
    this.s42_1 = new Long(0, 0);
    this.t42_1 = new Long(0, 0);
  }
  var HttpTimeoutCapability$instance;
  function HttpTimeoutCapability() {
  }
  protoOf(HttpTimeoutCapability).toString = function () {
    return 'HttpTimeoutCapability';
  };
  protoOf(HttpTimeoutCapability).hashCode = function () {
    return 2058496954;
  };
  protoOf(HttpTimeoutCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpTimeoutCapability))
      return false;
    return true;
  };
  function HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Init$(request, $this) {
    var tmp = request.d3d_1.c2t();
    var tmp0_safe_receiver = request.c43(HttpTimeoutCapability$instance);
    HttpRequestTimeoutException.call($this, tmp, tmp0_safe_receiver == null ? null : tmp0_safe_receiver.z42());
    return $this;
  }
  function HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$(request) {
    var tmp = HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Init$(request, objectCreate(protoOf(HttpRequestTimeoutException)));
    captureStack(tmp, HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$);
    return tmp;
  }
  function HttpRequestTimeoutException(url, timeoutMillis, cause) {
    cause = cause === VOID ? null : cause;
    IOException$IOException_init_$Init$('Request timeout has expired [url=' + url + ', request_timeout=' + toString(timeoutMillis == null ? 'unknown' : timeoutMillis) + ' ms]', cause, this);
    captureStack(this, HttpRequestTimeoutException);
    this.d43_1 = url;
    this.e43_1 = timeoutMillis;
  }
  protoOf(HttpRequestTimeoutException).o1h = function () {
    return new HttpRequestTimeoutException(this.d43_1, this.e43_1, this.cause);
  };
  function get_supportsRequestTimeout(_this__u8e3s4) {
    _init_properties_HttpTimeout_kt__pucqrr();
    var tmp;
    var tmp_0;
    if (!isWebsocket(_this__u8e3s4.d3d_1.s2r())) {
      tmp_0 = !(_this__u8e3s4.g3d_1 instanceof ClientUpgradeContent);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !(_this__u8e3s4.g3d_1 instanceof SSEClientContent);
    } else {
      tmp = false;
    }
    return tmp;
  }
  function applyRequestTimeout(_this__u8e3s4, request, requestTimeout) {
    _init_properties_HttpTimeout_kt__pucqrr();
    if (requestTimeout == null || equals(requestTimeout, new Long(-1, 2147483647)))
      return Unit$instance;
    var executionContext = request.h3d_1;
    var tmp = new CoroutineName('request-timeout');
    var killer = launch(_this__u8e3s4, tmp, VOID, applyRequestTimeout$slambda_0(requestTimeout, request, executionContext, null));
    request.h3d_1.p1b(applyRequestTimeout$lambda(killer));
  }
  function HttpTimeoutConfig$_init_$ref_dl1k0m() {
    return constructCallableReference(function () {
      return HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
    }, 0, 0, 25);
  }
  function HttpTimeout$lambda($this$createClientPlugin) {
    _init_properties_HttpTimeout_kt__pucqrr();
    var requestTimeoutMillis = $this$createClientPlugin.f3l_1.z42();
    var connectTimeoutMillis = $this$createClientPlugin.f3l_1.a43();
    var socketTimeoutMillis = $this$createClientPlugin.f3l_1.b43();
    $this$createClientPlugin.i3l(Send$instance, HttpTimeout$lambda$slambda_0(connectTimeoutMillis, socketTimeoutMillis, requestTimeoutMillis, null));
    return Unit$instance;
  }
  function invoke$hasNotNullTimeouts(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, supportsRequestTimeout) {
    return supportsRequestTimeout && !(requestTimeoutMillis == null) || !(connectTimeoutMillis == null) || !(socketTimeoutMillis == null);
  }
  function HttpTimeout$lambda$slambda($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation) {
    this.n43_1 = $connectTimeoutMillis;
    this.o43_1 = $socketTimeoutMillis;
    this.p43_1 = $requestTimeoutMillis;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpTimeout$lambda$slambda).o3r = function ($this$on, request, $completion) {
    return this.p3r($this$on, request, $completion).y8();
  };
  protoOf(HttpTimeout$lambda$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.o3r(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpTimeout$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            var supportsRequestTimeout = get_supportsRequestTimeout(this.r43_1);
            var configuration = this.r43_1.c43(HttpTimeoutCapability$instance);
            if (configuration == null && invoke$hasNotNullTimeouts(this.p43_1, this.n43_1, this.o43_1, supportsRequestTimeout)) {
              configuration = HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
              this.r43_1.q42(HttpTimeoutCapability$instance, configuration);
            }

            var tmp0_safe_receiver = configuration;
            if (tmp0_safe_receiver == null)
              null;
            else {
              var tmp0_elvis_lhs = tmp0_safe_receiver.a43();
              tmp0_safe_receiver.v42(tmp0_elvis_lhs == null ? this.n43_1 : tmp0_elvis_lhs);
              var tmp1_elvis_lhs = tmp0_safe_receiver.b43();
              tmp0_safe_receiver.w42(tmp1_elvis_lhs == null ? this.o43_1 : tmp1_elvis_lhs);
              if (supportsRequestTimeout) {
                var tmp2_elvis_lhs = tmp0_safe_receiver.z42();
                tmp0_safe_receiver.u42(tmp2_elvis_lhs == null ? this.p43_1 : tmp2_elvis_lhs);
                applyRequestTimeout(this.q43_1, this.r43_1, tmp0_safe_receiver.z42());
              }
            }

            this.q8_1 = 1;
            suspendResult = this.q43_1.s3r(this.r43_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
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
  protoOf(HttpTimeout$lambda$slambda).p3r = function ($this$on, request, completion) {
    var i = new HttpTimeout$lambda$slambda(this.n43_1, this.o43_1, this.p43_1, completion);
    i.q43_1 = $this$on;
    i.r43_1 = request;
    return i;
  };
  function HttpTimeout$lambda$slambda_0($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation) {
    var i = new HttpTimeout$lambda$slambda($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.o3r($this$on, request, $completion);
    }, 2);
  }
  function applyRequestTimeout$slambda($requestTimeout, $request, $executionContext, resultContinuation) {
    this.a44_1 = $requestTimeout;
    this.b44_1 = $request;
    this.c44_1 = $executionContext;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(applyRequestTimeout$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(applyRequestTimeout$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(applyRequestTimeout$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            Duration$Companion$getInstance();
            var this_0 = this.a44_1;
            suspendResult = delay_0(toDuration(this_0, DurationUnit$MILLISECONDS$getInstance()), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var cause = HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$(this.b44_1);
            var this_1 = get_LOGGER_6();
            if (get_isTraceEnabled(this_1)) {
              this_1.m2f('Request timeout: ' + this.b44_1.d3d_1.toString());
            }

            cancel_2(this.c44_1, ensureNotNull(cause.message), cause);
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
  protoOf(applyRequestTimeout$slambda).p26 = function ($this$launch, completion) {
    var i = new applyRequestTimeout$slambda(this.a44_1, this.b44_1, this.c44_1, completion);
    i.d44_1 = $this$launch;
    return i;
  };
  function applyRequestTimeout$slambda_0($requestTimeout, $request, $executionContext, resultContinuation) {
    var i = new applyRequestTimeout$slambda($requestTimeout, $request, $executionContext, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function applyRequestTimeout$lambda($killer) {
    return function (it) {
      $killer.x1b();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpTimeout_kt_9oyjbd;
  function _init_properties_HttpTimeout_kt__pucqrr() {
    var state = properties_initialized_HttpTimeout_kt_9oyjbd;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpTimeout_kt_9oyjbd = 0;
    try {
      LOGGER_6 = KtorSimpleLogger('io.ktor.client.plugins.HttpTimeout');
      var tmp = HttpTimeoutConfig$_init_$ref_dl1k0m();
      HttpTimeout = createClientPlugin_0('HttpTimeout', tmp, HttpTimeout$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpTimeout_kt_9oyjbd = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_SKIP_SAVE_BODY() {
    _init_properties_SaveBody_kt__lbc3fj();
    return SKIP_SAVE_BODY;
  }
  var SKIP_SAVE_BODY;
  function get_RESPONSE_BODY_SAVED() {
    _init_properties_SaveBody_kt__lbc3fj();
    return RESPONSE_BODY_SAVED;
  }
  var RESPONSE_BODY_SAVED;
  function get_LOGGER_7() {
    _init_properties_SaveBody_kt__lbc3fj();
    var tmp0 = LOGGER$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('LOGGER', 0, tmp, _get_LOGGER_$ref_77hhxy(), null);
    return tmp0.n1();
  }
  var LOGGER$delegate;
  function get_SaveBody() {
    _init_properties_SaveBody_kt__lbc3fj();
    return SaveBody;
  }
  var SaveBody;
  var SaveBodyPlugin;
  function get_isSaved(_this__u8e3s4) {
    _init_properties_SaveBody_kt__lbc3fj();
    return _this__u8e3s4.w3e().s3e().r28(get_RESPONSE_BODY_SAVED());
  }
  function tryCancelBody(_this__u8e3s4, e) {
    e = e === VOID ? null : e;
    _init_properties_SaveBody_kt__lbc3fj();
    var byteChannel = _this__u8e3s4.x3e();
    if (!byteChannel.r1x()) {
      try {
        byteChannel.x1x(e);
      } catch ($p) {
        if ($p instanceof CancellationException) {
          var cause = $p;
          throw cause;
        } else {
          if ($p instanceof Exception) {
            var cause_0 = $p;
            get_LOGGER_7().l2f('Failed to cancel response body', cause_0);
          } else {
            throw $p;
          }
        }
      }
    }
  }
  function SaveBodyPluginConfig() {
    this.e44_1 = false;
  }
  function LOGGER$delegate$lambda() {
    _init_properties_SaveBody_kt__lbc3fj();
    return KtorSimpleLogger('io.ktor.client.plugins.SaveBody');
  }
  function _get_LOGGER_$ref_77hhxy() {
    return constructCallableReference(function () {
      return get_LOGGER_7();
    }, 0, 0, 26);
  }
  function SaveBody$lambda($this$createClientPlugin) {
    _init_properties_SaveBody_kt__lbc3fj();
    var tmp = HttpReceivePipeline$Phases$getInstance().a3l_1;
    $this$createClientPlugin.e3l_1.b3b_1.r2e(tmp, SaveBody$lambda$slambda_0(null));
    return Unit$instance;
  }
  function SaveBody$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SaveBody$lambda$slambda).x3k = function ($this$intercept, response, $completion) {
    return this.y3k($this$intercept, response, $completion).y8();
  };
  protoOf(SaveBody$lambda$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.x3k(tmp_0, tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(SaveBody$lambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 7;
            this.s44_1 = this.o44_1.w3e();
            this.p44_1 = this.s44_1.s3e();
            if (this.p44_1.r28(get_SKIP_SAVE_BODY())) {
              var this_0 = get_LOGGER_7();
              if (get_isTraceEnabled(this_0)) {
                this_0.m2f('Skipping body saving for ' + this.s44_1.r3e().f3f().toString());
              }
              return Unit$instance;
            }

            this.q44_1 = null;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 4;
            this.r8_1 = 3;
            var this_1 = get_LOGGER_7();
            if (get_isTraceEnabled(this_1)) {
              this_1.m2f('Saving body for ' + this.s44_1.r3e().f3f().toString());
            }

            this.q8_1 = 2;
            suspendResult = save(this.s44_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.r44_1 = suspendResult.d3c();
            this.r8_1 = 7;
            this.q8_1 = 5;
            continue $sm;
          case 3:
            this.r8_1 = 4;
            if (this.t8_1 instanceof Error) {
              var e = this.t8_1;
              this.q44_1 = e;
              throw e;
            } else {
              throw this.t8_1;
            }

          case 4:
            this.r8_1 = 7;
            var t = this.t8_1;
            tryCancelBody(this.o44_1, this.q44_1);
            throw t;
          case 5:
            var tmp_0 = this.r44_1;
            this.r8_1 = 7;
            tryCancelBody(this.o44_1, this.q44_1);
            var savedResponse = tmp_0;
            this.p44_1.s28(get_RESPONSE_BODY_SAVED(), Unit$instance);
            this.q8_1 = 6;
            suspendResult = this.n44_1.r2d(savedResponse, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            return Unit$instance;
          case 7:
            throw this.t8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.r8_1 === 7) {
          throw e_0;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e_0;
        }
      }
     while (true);
  };
  protoOf(SaveBody$lambda$slambda).y3k = function ($this$intercept, response, completion) {
    var i = new SaveBody$lambda$slambda(completion);
    i.n44_1 = $this$intercept;
    i.o44_1 = response;
    return i;
  };
  function SaveBody$lambda$slambda_0(resultContinuation) {
    var i = new SaveBody$lambda$slambda(resultContinuation);
    return constructCallableReference(function ($this$intercept, response, $completion) {
      return i.x3k($this$intercept, response, $completion);
    }, 2);
  }
  function SaveBodyPluginConfig$_init_$ref_lwjaof() {
    return constructCallableReference(function () {
      return new SaveBodyPluginConfig();
    }, 0, 0, 27, '<init>');
  }
  function SaveBodyPlugin$lambda($this$createClientPlugin) {
    _init_properties_SaveBody_kt__lbc3fj();
    if ($this$createClientPlugin.f3l_1.e44_1) {
      get_LOGGER_7().k2f('It is no longer possible to disable body saving for all requests. Use client.prepareRequest(...).execute { ... } syntax to prevent saving the body in memory.\n\nThis API is deprecated and will be removed in Ktor 4.0.0\nIf you were relying on this functionality, share your use case by commenting on this issue: https://youtrack.jetbrains.com/issue/KTOR-8367/');
    } else {
      get_LOGGER_7().k2f('The SaveBodyPlugin plugin is deprecated and can be safely removed. Request bodies are now saved in memory by default for all non-streaming responses.');
    }
    return Unit$instance;
  }
  var properties_initialized_SaveBody_kt_hzvee7;
  function _init_properties_SaveBody_kt__lbc3fj() {
    var state = properties_initialized_SaveBody_kt_hzvee7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SaveBody_kt_hzvee7 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'SkipSaveBody';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Unit);
      var tmp_0 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      SKIP_SAVE_BODY = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'ResponseBodySaved';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(Unit);
      var tmp_4 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      RESPONSE_BODY_SAVED = new AttributeKey(name_0, tmp$ret$1_0);
      LOGGER$delegate = lazy(LOGGER$delegate$lambda);
      SaveBody = createClientPlugin('SaveBody', SaveBody$lambda);
      var tmp_7 = SaveBodyPluginConfig$_init_$ref_lwjaof();
      SaveBodyPlugin = createClientPlugin_0('DoubleReceivePlugin', tmp_7, SaveBodyPlugin$lambda);
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_SaveBody_kt_hzvee7 = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_UserAgent_kt_pu3g16;
  function HookHandler(hook, handler) {
    this.t44_1 = hook;
    this.u44_1 = handler;
  }
  protoOf(HookHandler).k3d = function (client) {
    this.t44_1.l3k(client, this.u44_1);
  };
  function ClientPluginBuilder$ClientPluginBuilder$onClose$lambda() {
    return Unit$instance;
  }
  function ClientPluginBuilder(key, client, pluginConfig) {
    this.d3l_1 = key;
    this.e3l_1 = client;
    this.f3l_1 = pluginConfig;
    // Inline function 'kotlin.collections.mutableListOf' call
    this.g3l_1 = ArrayList$ArrayList_init_$Create$();
    this.h3l_1 = ClientPluginBuilder$ClientPluginBuilder$onClose$lambda;
  }
  protoOf(ClientPluginBuilder).o3z = function (block) {
    this.i3l(RequestHook$instance, block);
  };
  protoOf(ClientPluginBuilder).q3t = function (block) {
    this.i3l(TransformResponseBodyHook$instance, block);
  };
  protoOf(ClientPluginBuilder).i3l = function (hook, handler) {
    this.g3l_1.c1(new HookHandler(hook, handler));
  };
  function ClientPluginInstance$ClientPluginInstance$onClose$lambda() {
    return Unit$instance;
  }
  function ClientPluginInstance(key, config, body) {
    this.v44_1 = key;
    this.w44_1 = config;
    this.x44_1 = body;
    this.y44_1 = ClientPluginInstance$ClientPluginInstance$onClose$lambda;
  }
  protoOf(ClientPluginInstance).k3d = function (scope) {
    var tmp0 = new ClientPluginBuilder(this.v44_1, scope, this.w44_1);
    // Inline function 'kotlin.apply' call
    this.x44_1(tmp0);
    var pluginBuilder = tmp0;
    this.y44_1 = pluginBuilder.h3l_1;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = pluginBuilder.g3l_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      element.k3d(scope);
    }
  };
  protoOf(ClientPluginInstance).g4 = function () {
    this.y44_1();
  };
  var SetupRequest$instance;
  function SetupRequest$SetupRequest$install$slambda($handler, resultContinuation) {
    this.h45_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SetupRequest$SetupRequest$install$slambda).w3b = function ($this$intercept, it, $completion) {
    return this.x3b($this$intercept, it, $completion).y8();
  };
  protoOf(SetupRequest$SetupRequest$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(SetupRequest$SetupRequest$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.h45_1(this.i45_1.n2e_1, this);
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
  protoOf(SetupRequest$SetupRequest$install$slambda).x3b = function ($this$intercept, it, completion) {
    var i = new SetupRequest$SetupRequest$install$slambda(this.h45_1, completion);
    i.i45_1 = $this$intercept;
    i.j45_1 = it;
    return i;
  };
  function SetupRequest$SetupRequest$install$slambda_0($handler, resultContinuation) {
    var i = new SetupRequest$SetupRequest$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.w3b($this$intercept, it, $completion);
    }, 2);
  }
  function SetupRequest() {
  }
  protoOf(SetupRequest).k45 = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().g3k_1;
    client.y3a_1.r2e(tmp, SetupRequest$SetupRequest$install$slambda_0(handler, null));
  };
  protoOf(SetupRequest).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.k45(client, isSuspendFunction(tmp, 1) ? tmp : THROW_CCE());
  };
  var Send$instance;
  function Send$Sender(httpSendSender, coroutineContext) {
    this.q3r_1 = httpSendSender;
    this.r3r_1 = coroutineContext;
  }
  protoOf(Send$Sender).n1a = function () {
    return this.r3r_1;
  };
  protoOf(Send$Sender).s3r = function (requestBuilder, $completion) {
    return this.q3r_1.u41(requestBuilder, $completion);
  };
  function Send$Send$install$slambda($handler, $client, resultContinuation) {
    this.t45_1 = $handler;
    this.u45_1 = $client;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(Send$Send$install$slambda).x45 = function ($this$intercept, request, $completion) {
    return this.y45($this$intercept, request, $completion).y8();
  };
  protoOf(Send$Send$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, Sender) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.x45(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(Send$Send$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.t45_1(new Send$Sender(this.v45_1, this.u45_1.x3a_1), this.w45_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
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
  protoOf(Send$Send$install$slambda).y45 = function ($this$intercept, request, completion) {
    var i = new Send$Send$install$slambda(this.t45_1, this.u45_1, completion);
    i.v45_1 = $this$intercept;
    i.w45_1 = request;
    return i;
  };
  function Send$Send$install$slambda_0($handler, $client, resultContinuation) {
    var i = new Send$Send$install$slambda($handler, $client, resultContinuation);
    return constructCallableReference(function ($this$intercept, request, $completion) {
      return i.x45($this$intercept, request, $completion);
    }, 2);
  }
  function Send() {
  }
  protoOf(Send).z45 = function (client, handler) {
    plugin(client, HttpSend$Plugin$getInstance()).p42(Send$Send$install$slambda_0(handler, client, null));
  };
  protoOf(Send).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.z45(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function createClientPlugin(name, body) {
    return createClientPlugin_0(name, createClientPlugin$lambda, body);
  }
  function createClientPlugin_0(name, createConfiguration, body) {
    return new ClientPluginImpl(name, createConfiguration, body);
  }
  function ClientPluginImpl(name, createConfiguration, body) {
    this.a46_1 = createConfiguration;
    this.b46_1 = body;
    // Inline function 'io.ktor.util.AttributeKey' call
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(ClientPluginInstance);
    var tmp_0 = null instanceof ClientPluginInstance;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(ClientPluginInstance), arrayOf([createInvariantKTypeProjection(createKType(createKTypeParameter('PluginConfigT', arrayOf([createKType(PrimitiveClasses$getInstance().mb(), arrayOf([]), false)]), 'invariant', false, 'io.ktor.client.plugins.api.ClientPluginImpl'), arrayOf([]), false))]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.c46_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(ClientPluginImpl).m1 = function () {
    return this.c46_1;
  };
  protoOf(ClientPluginImpl).d46 = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = this.a46_1();
    block(this_0);
    var config = this_0;
    return new ClientPluginInstance(this.c46_1, config, this.b46_1);
  };
  protoOf(ClientPluginImpl).i3e = function (block) {
    return this.d46(block);
  };
  protoOf(ClientPluginImpl).e46 = function (plugin, scope) {
    plugin.k3d(scope);
  };
  protoOf(ClientPluginImpl).j3e = function (plugin, scope) {
    return this.e46(plugin instanceof ClientPluginInstance ? plugin : THROW_CCE(), scope);
  };
  function createClientPlugin$lambda() {
    return Unit$instance;
  }
  function TransformResponseBodyContext() {
  }
  function OnRequestContext() {
  }
  var RequestHook$instance;
  function RequestHook$RequestHook$install$slambda($handler, resultContinuation) {
    this.n46_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RequestHook$RequestHook$install$slambda).w3b = function ($this$intercept, it, $completion) {
    return this.x3b($this$intercept, it, $completion).y8();
  };
  protoOf(RequestHook$RequestHook$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(RequestHook$RequestHook$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.n46_1(new OnRequestContext(), this.o46_1.n2e_1, this.o46_1.q2d(), this);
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
  protoOf(RequestHook$RequestHook$install$slambda).x3b = function ($this$intercept, it, completion) {
    var i = new RequestHook$RequestHook$install$slambda(this.n46_1, completion);
    i.o46_1 = $this$intercept;
    i.p46_1 = it;
    return i;
  };
  function RequestHook$RequestHook$install$slambda_0($handler, resultContinuation) {
    var i = new RequestHook$RequestHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.w3b($this$intercept, it, $completion);
    }, 2);
  }
  function RequestHook() {
  }
  protoOf(RequestHook).q46 = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().h3k_1;
    client.y3a_1.r2e(tmp, RequestHook$RequestHook$install$slambda_0(handler, null));
  };
  protoOf(RequestHook).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.q46(client, isSuspendFunction(tmp, 3) ? tmp : THROW_CCE());
  };
  var TransformResponseBodyHook$instance;
  function TransformResponseBodyHook$TransformResponseBodyHook$install$slambda($handler, resultContinuation) {
    this.z46_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).r3c = function ($this$intercept, it, $completion) {
    return this.s3c($this$intercept, it, $completion).y8();
  };
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r3c(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            var _destruct__k2r9zo = this.a47_1.q2d();
            this.c47_1 = _destruct__k2r9zo.fg();
            var content = _destruct__k2r9zo.gg();
            if (!isInterface(content, ByteReadChannel))
              return Unit$instance;
            this.q8_1 = 1;
            suspendResult = this.z46_1(new TransformResponseBodyContext(), this.a47_1.n2e_1.d3c(), content, this.c47_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp0_elvis_lhs = suspendResult;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              return Unit$instance;
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            var newContent = tmp_0;
            var tmp_1;
            if (!(newContent instanceof NullBody)) {
              tmp_1 = !this.c47_1.e2f_1.ua(newContent);
            } else {
              tmp_1 = false;
            }

            if (tmp_1) {
              throw IllegalStateException$IllegalStateException_init_$Create$('transformResponseBody returned ' + toString(newContent) + ' but expected value of type ' + this.c47_1.toString());
            }

            this.q8_1 = 2;
            suspendResult = this.a47_1.r2d(new HttpResponseContainer(this.c47_1, newContent), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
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
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).s3c = function ($this$intercept, it, completion) {
    var i = new TransformResponseBodyHook$TransformResponseBodyHook$install$slambda(this.z46_1, completion);
    i.a47_1 = $this$intercept;
    i.b47_1 = it;
    return i;
  };
  function TransformResponseBodyHook$TransformResponseBodyHook$install$slambda_0($handler, resultContinuation) {
    var i = new TransformResponseBodyHook$TransformResponseBodyHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.r3c($this$intercept, it, $completion);
    }, 2);
  }
  function TransformResponseBodyHook() {
  }
  protoOf(TransformResponseBodyHook).d47 = function (client, handler) {
    var tmp = HttpResponsePipeline$Phases$getInstance().d3e_1;
    client.z3a_1.r2e(tmp, TransformResponseBodyHook$TransformResponseBodyHook$install$slambda_0(handler, null));
  };
  protoOf(TransformResponseBodyHook).l3k = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.d47(client, isSuspendFunction(tmp, 4) ? tmp : THROW_CCE());
  };
  var properties_initialized_HttpCache_kt_wph2h6;
  var properties_initialized_HttpCacheStorage_kt_bvj7s3;
  var properties_initialized_HttpCookies_kt_8twc09;
  var properties_initialized_ResponseObserver_kt_f8skbd;
  var SSECapability$instance;
  function SSECapability() {
  }
  protoOf(SSECapability).toString = function () {
    return 'SSECapability';
  };
  protoOf(SSECapability).hashCode = function () {
    return -177755299;
  };
  protoOf(SSECapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SSECapability))
      return false;
    return true;
  };
  var properties_initialized_SSE_kt_scp42z;
  var properties_initialized_SSEBufferPolicy_kt_up6r5l;
  function SSEClientContent() {
  }
  var properties_initialized_builders_kt_nukecm;
  function DefaultClientWebSocketSession(call, delegate) {
    this.e47_1 = delegate;
    this.f47_1 = call;
  }
  protoOf(DefaultClientWebSocketSession).z32 = function (frame, $completion) {
    return this.e47_1.z32(frame, $completion);
  };
  protoOf(DefaultClientWebSocketSession).m1x = function ($completion) {
    return this.e47_1.m1x($completion);
  };
  protoOf(DefaultClientWebSocketSession).v32 = function (_set____db54di) {
    this.e47_1.v32(_set____db54di);
  };
  protoOf(DefaultClientWebSocketSession).w32 = function () {
    return this.e47_1.w32();
  };
  protoOf(DefaultClientWebSocketSession).x32 = function () {
    return this.e47_1.x32();
  };
  protoOf(DefaultClientWebSocketSession).y32 = function () {
    return this.e47_1.y32();
  };
  protoOf(DefaultClientWebSocketSession).n1a = function () {
    return this.e47_1.n1a();
  };
  protoOf(DefaultClientWebSocketSession).u32 = function (negotiatedExtensions) {
    this.e47_1.u32(negotiatedExtensions);
  };
  function DelegatingClientWebSocketSession(call, session) {
    this.g47_1 = session;
    this.h47_1 = call;
  }
  protoOf(DelegatingClientWebSocketSession).z32 = function (frame, $completion) {
    return this.g47_1.z32(frame, $completion);
  };
  protoOf(DelegatingClientWebSocketSession).m1x = function ($completion) {
    return this.g47_1.m1x($completion);
  };
  protoOf(DelegatingClientWebSocketSession).v32 = function (_set____db54di) {
    this.g47_1.v32(_set____db54di);
  };
  protoOf(DelegatingClientWebSocketSession).w32 = function () {
    return this.g47_1.w32();
  };
  protoOf(DelegatingClientWebSocketSession).x32 = function () {
    return this.g47_1.x32();
  };
  protoOf(DelegatingClientWebSocketSession).y32 = function () {
    return this.g47_1.y32();
  };
  protoOf(DelegatingClientWebSocketSession).n1a = function () {
    return this.g47_1.n1a();
  };
  function WebSocketContent() {
    ClientUpgradeContent.call(this);
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    var nonce = generateNonce(16);
    this_0.q(Base64$Default$getInstance().qi(nonce));
    this.k47_1 = this_0.toString();
    // Inline function 'kotlin.apply' call
    var this_1 = new HeadersBuilder();
    this_1.g2b('Upgrade', 'websocket');
    this_1.g2b('Connection', 'Upgrade');
    this_1.g2b('Sec-WebSocket-Key', this.k47_1);
    this_1.g2b('Sec-WebSocket-Version', '13');
    this.l47_1 = this_1.t2j();
  }
  protoOf(WebSocketContent).b2o = function () {
    return this.l47_1;
  };
  protoOf(WebSocketContent).toString = function () {
    return 'WebSocketContent';
  };
  function get_REQUEST_EXTENSIONS_KEY() {
    _init_properties_WebSockets_kt__jaqpbo();
    return REQUEST_EXTENSIONS_KEY;
  }
  var REQUEST_EXTENSIONS_KEY;
  function get_WEBSOCKETS_KEY() {
    _init_properties_WebSockets_kt__jaqpbo();
    return WEBSOCKETS_KEY;
  }
  var WEBSOCKETS_KEY;
  function get_LOGGER_8() {
    _init_properties_WebSockets_kt__jaqpbo();
    return LOGGER_7;
  }
  var LOGGER_7;
  var WebSockets$Plugin$instance;
  function WebSockets$Plugin$getInstance() {
    WebSockets$static_init();
    return WebSockets$Plugin$instance;
  }
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda($extensionsSupported, $plugin, resultContinuation) {
    this.u47_1 = $extensionsSupported;
    this.v47_1 = $plugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).w3b = function ($this$intercept, it, $completion) {
    return this.x3b($this$intercept, it, $completion).y8();
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w3b(tmp_0, tmp_1, $completion);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            if (!isWebsocket(this.w47_1.n2e_1.d3d_1.s2r())) {
              var this_0 = get_LOGGER_8();
              if (get_isTraceEnabled(this_0)) {
                this_0.m2f('Skipping WebSocket plugin for non-websocket request: ' + this.w47_1.n2e_1.d3d_1.toString());
              }
              return Unit$instance;
            }

            var this_1 = get_LOGGER_8();
            if (get_isTraceEnabled(this_1)) {
              this_1.m2f('Sending WebSocket request ' + this.w47_1.n2e_1.d3d_1.toString());
            }

            this.w47_1.n2e_1.q42(WebSocketCapability$instance, Unit$instance);
            if (this.u47_1) {
              WebSockets$installExtensions(this.v47_1, this.w47_1.n2e_1);
            }

            this.w47_1.n2e_1.i3d_1.t28(get_WEBSOCKETS_KEY(), this.v47_1);
            this.q8_1 = 1;
            suspendResult = this.w47_1.r2d(new WebSocketContent(), this);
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
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).x3b = function ($this$intercept, it, completion) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda(this.u47_1, this.v47_1, completion);
    i.w47_1 = $this$intercept;
    i.x47_1 = it;
    return i;
  };
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_0($extensionsSupported, $plugin, resultContinuation) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda($extensionsSupported, $plugin, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.w3b($this$intercept, it, $completion);
    }, 2);
  }
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_1($plugin, $extensionsSupported, resultContinuation) {
    this.g48_1 = $plugin;
    this.h48_1 = $extensionsSupported;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).r3c = function ($this$intercept, _destruct__k2r9zo, $completion) {
    return this.s3c($this$intercept, _destruct__k2r9zo, $completion).y8();
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r3c(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            var info = this.j48_1.fg();
            var session = this.j48_1.gg();
            var response = this.i48_1.n2e_1.d3c();
            var status = response.y3e();
            var requestContent = get_request(response).g3f();
            if (!(requestContent instanceof WebSocketContent)) {
              var this_0 = get_LOGGER_8();
              if (get_isTraceEnabled(this_0)) {
                this_0.m2f('Skipping non-websocket response from ' + this.i48_1.n2e_1.r3e().f3f().toString() + ': ' + toString(requestContent));
              }
              return Unit$instance;
            }

            if (!status.equals(HttpStatusCode$Companion$getInstance().x2o_1)) {
              throw WebSocketException$WebSocketException_init_$Create$('Handshake exception, expected status code ' + HttpStatusCode$Companion$getInstance().x2o_1.a2r_1 + ' but was ' + status.a2r_1);
            }

            if (!isInterface(session, WebSocketSession)) {
              throw WebSocketException$WebSocketException_init_$Create$('Handshake exception, expected `WebSocketSession` content but was ' + toString(getKClassFromExpression(session)));
            }

            var this_1 = get_LOGGER_8();
            if (get_isTraceEnabled(this_1)) {
              this_1.m2f('Receive websocket session from ' + this.i48_1.n2e_1.r3e().f3f().toString() + ': ' + toString(session));
            }

            if (!equalsLong(this.g48_1.l48_1, new Long(2147483647, 0))) {
              session.v32(this.g48_1.l48_1);
            }

            var tmp_0;
            if (info.e2f_1.equals(getKClass(DefaultClientWebSocketSession))) {
              var defaultSession = this.g48_1.p48(session);
              var clientSession = new DefaultClientWebSocketSession(this.i48_1.n2e_1, defaultSession);
              var tmp_1;
              if (this.h48_1) {
                tmp_1 = WebSockets$completeNegotiation(this.g48_1, this.i48_1.n2e_1);
              } else {
                tmp_1 = emptyList();
              }
              var negotiated = tmp_1;
              clientSession.u32(negotiated);
              tmp_0 = clientSession;
            } else {
              tmp_0 = new DelegatingClientWebSocketSession(this.i48_1.n2e_1, session);
            }

            var clientSession_0 = tmp_0;
            this.q8_1 = 1;
            suspendResult = this.i48_1.r2d(new HttpResponseContainer(info, clientSession_0), this);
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
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).s3c = function ($this$intercept, _destruct__k2r9zo, completion) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda_1(this.g48_1, this.h48_1, completion);
    i.i48_1 = $this$intercept;
    i.j48_1 = _destruct__k2r9zo;
    return i;
  };
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_2($plugin, $extensionsSupported, resultContinuation) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda_1($plugin, $extensionsSupported, resultContinuation);
    return constructCallableReference(function ($this$intercept, _destruct__k2r9zo, $completion) {
      return i.r3c($this$intercept, _destruct__k2r9zo, $completion);
    }, 2);
  }
  var WebSockets$static_init_state;
  function WebSockets$static_init() {
    var state = WebSockets$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WebSockets);
    }
    WebSockets$static_init_state = 0;
    try {
      if (WebSockets$Plugin$instance == null)
        new WebSockets$Plugin();
    } catch ($p) {
      var reason = $p;
      WebSockets$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WebSockets$installExtensions($this, context) {
    var installed = $this.m48_1.t2j();
    context.i3d_1.s28(get_REQUEST_EXTENSIONS_KEY(), installed);
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = installed.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var list = element.c3a();
      addAll(destination, list);
    }
    var protocols = destination;
    WebSockets$addNegotiatedProtocols($this, context, protocols);
  }
  function WebSockets$completeNegotiation($this, call) {
    var tmp0_safe_receiver = call.d3c().b2o().qd('Sec-WebSocket-Extensions');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = parseWebSocketExtensions(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    var serverExtensions = tmp1_elvis_lhs == null ? emptyList() : tmp1_elvis_lhs;
    var clientExtensions = call.s3e().p28(get_REQUEST_EXTENSIONS_KEY());
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = clientExtensions.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (element.d3a(serverExtensions)) {
        destination.c1(element);
      }
    }
    return destination;
  }
  function WebSockets$addNegotiatedProtocols($this, context, protocols) {
    if (protocols.r())
      return Unit$instance;
    var headerValue = joinToString(protocols, ',');
    header(context, 'Sec-WebSocket-Extensions', headerValue);
  }
  function WebSockets$Config() {
    this.q48_1 = new WebSocketExtensionsConfig();
    this.r48_1 = new WebSocketChannelsConfig();
    this.s48_1 = new Long(0, 0);
    this.t48_1 = new Long(2147483647, 0);
    this.u48_1 = null;
  }
  function WebSockets$Plugin() {
    WebSockets$Plugin$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'Websocket';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(WebSockets);
    var tmp_0 = null instanceof WebSockets;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(WebSockets), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.v48_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(WebSockets$Plugin).m1 = function () {
    return this.v48_1;
  };
  protoOf(WebSockets$Plugin).w48 = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new WebSockets$Config();
    block(this_0);
    var config = this_0;
    return new WebSockets(config.s48_1, config.t48_1, config.q48_1, config.u48_1, config.r48_1);
  };
  protoOf(WebSockets$Plugin).i3e = function (block) {
    return this.w48(block);
  };
  protoOf(WebSockets$Plugin).x48 = function (plugin, scope) {
    var extensionsSupported = scope.s3a_1.k3i().j2(WebSocketExtensionsCapability$instance);
    var tmp = HttpRequestPipeline$Phases$getInstance().j3k_1;
    scope.y3a_1.r2e(tmp, WebSockets$Plugin$WebSockets$Plugin$install$slambda_0(extensionsSupported, plugin, null));
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().d3e_1;
    scope.z3a_1.r2e(tmp_0, WebSockets$Plugin$WebSockets$Plugin$install$slambda_2(plugin, extensionsSupported, null));
  };
  protoOf(WebSockets$Plugin).j3e = function (plugin, scope) {
    return this.x48(plugin instanceof WebSockets ? plugin : THROW_CCE(), scope);
  };
  function WebSockets(pingIntervalMillis, maxFrameSize, extensionsConfig, contentConverter, channelsConfig) {
    WebSockets$Plugin$getInstance();
    contentConverter = contentConverter === VOID ? null : contentConverter;
    channelsConfig = channelsConfig === VOID ? WebSocketChannelsConfig$Companion$getInstance().a33_1 : channelsConfig;
    WebSockets$static_init();
    this.k48_1 = pingIntervalMillis;
    this.l48_1 = maxFrameSize;
    this.m48_1 = extensionsConfig;
    this.n48_1 = contentConverter;
    this.o48_1 = channelsConfig;
  }
  protoOf(WebSockets).p48 = function (session) {
    if (isInterface(session, DefaultWebSocketSession))
      return session;
    // Inline function 'kotlin.Long.times' call
    var this_0 = this.k48_1;
    var timeoutMillis = multiply(this_0, fromInt(2));
    // Inline function 'kotlin.also' call
    var this_1 = DefaultWebSocketSession_0(session, this.k48_1, timeoutMillis, this.o48_1);
    this_1.v32(this.l48_1);
    return this_1;
  };
  var WebSocketExtensionsCapability$instance;
  function WebSocketExtensionsCapability() {
  }
  protoOf(WebSocketExtensionsCapability).toString = function () {
    return 'WebSocketExtensionsCapability';
  };
  protoOf(WebSocketExtensionsCapability).hashCode = function () {
    return 806573237;
  };
  protoOf(WebSocketExtensionsCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WebSocketExtensionsCapability))
      return false;
    return true;
  };
  var WebSocketCapability$instance;
  function WebSocketCapability() {
  }
  protoOf(WebSocketCapability).toString = function () {
    return 'WebSocketCapability';
  };
  protoOf(WebSocketCapability).hashCode = function () {
    return -1146563391;
  };
  protoOf(WebSocketCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WebSocketCapability))
      return false;
    return true;
  };
  function WebSocketException$WebSocketException_init_$Init$(message, $this) {
    WebSocketException.call($this, message, null);
    return $this;
  }
  function WebSocketException$WebSocketException_init_$Create$(message) {
    var tmp = WebSocketException$WebSocketException_init_$Init$(message, objectCreate(protoOf(WebSocketException)));
    captureStack(tmp, WebSocketException$WebSocketException_init_$Create$);
    return tmp;
  }
  function WebSocketException(message, cause) {
    IllegalStateException$IllegalStateException_init_$Init$_1(message, cause, this);
    captureStack(this, WebSocketException);
  }
  var properties_initialized_WebSockets_kt_2t2hw2;
  function _init_properties_WebSockets_kt__jaqpbo() {
    var state = properties_initialized_WebSockets_kt_2t2hw2;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_WebSockets_kt_2t2hw2 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'Websocket extensions';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtList);
      var tmp_0 = !(null == null) && isInterface(null, KtList);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtList), arrayOf([createInvariantKTypeProjection(createKType(getKClass(WebSocketExtension), arrayOf([getStarKTypeProjection()]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      REQUEST_EXTENSIONS_KEY = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'Websocket plugin config';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(WebSockets);
      var tmp_4 = null instanceof WebSockets;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(WebSockets), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      WEBSOCKETS_KEY = new AttributeKey(name_0, tmp$ret$1_0);
      LOGGER_7 = KtorSimpleLogger('io.ktor.client.plugins.websocket.WebSockets');
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_WebSockets_kt_2t2hw2 = 2;
      staticInitializationFailure(reason);
    }
  }
  function ClientUpgradeContent$ClientUpgradeContent$content$delegate$lambda() {
    return new ByteChannel();
  }
  function ClientUpgradeContent() {
    OutgoingContent$NoContent.call(this);
    this.z48_1 = lazy(ClientUpgradeContent$ClientUpgradeContent$content$delegate$lambda);
  }
  function DefaultHttpRequest(call, data) {
    this.a49_1 = call;
    this.b49_1 = data.e3i_1;
    this.c49_1 = data.d3i_1;
    this.d49_1 = data.g3i_1;
    this.e49_1 = data.f3i_1;
    this.f49_1 = data.i3i_1;
  }
  protoOf(DefaultHttpRequest).w3e = function () {
    return this.a49_1;
  };
  protoOf(DefaultHttpRequest).n1a = function () {
    return this.w3e().n1a();
  };
  protoOf(DefaultHttpRequest).e3f = function () {
    return this.b49_1;
  };
  protoOf(DefaultHttpRequest).f3f = function () {
    return this.c49_1;
  };
  protoOf(DefaultHttpRequest).g3f = function () {
    return this.d49_1;
  };
  protoOf(DefaultHttpRequest).b2o = function () {
    return this.e49_1;
  };
  protoOf(DefaultHttpRequest).s3e = function () {
    return this.f49_1;
  };
  function get_ResponseAdapterAttributeKey() {
    _init_properties_HttpRequest_kt__813lx1();
    return ResponseAdapterAttributeKey;
  }
  var ResponseAdapterAttributeKey;
  var HttpRequestBuilder$Companion$instance;
  function HttpRequestBuilder$Companion() {
  }
  function HttpRequestBuilder$HttpRequestBuilder$setCapability$lambda() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    return LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  function HttpRequestBuilder() {
    this.d3d_1 = new URLBuilder();
    this.e3d_1 = HttpMethod$Companion$getInstance().c2o_1;
    this.f3d_1 = new HeadersBuilder();
    this.g3d_1 = EmptyContent$getInstance();
    this.h3d_1 = SupervisorJob();
    this.i3d_1 = AttributesJsFn(true);
  }
  protoOf(HttpRequestBuilder).b2o = function () {
    return this.f3d_1;
  };
  protoOf(HttpRequestBuilder).z3i = function (value) {
    if (!(value == null)) {
      this.i3d_1.s28(get_BodyTypeAttributeKey(), value);
    } else {
      this.i3d_1.u28(get_BodyTypeAttributeKey());
    }
  };
  protoOf(HttpRequestBuilder).g49 = function () {
    return this.i3d_1.q28(get_BodyTypeAttributeKey());
  };
  protoOf(HttpRequestBuilder).t2j = function () {
    var tmp = this.d3d_1.t2j();
    var tmp_0 = this.e3d_1;
    var tmp_1 = this.f3d_1.t2j();
    var tmp_2 = this.g3d_1;
    var tmp0_elvis_lhs = tmp_2 instanceof OutgoingContent ? tmp_2 : null;
    var tmp_3;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'No request transformation found: ' + toString(this.g3d_1);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_3 = tmp0_elvis_lhs;
    }
    return new HttpRequestData(tmp, tmp_0, tmp_1, tmp_3, this.h3d_1, this.i3d_1);
  };
  protoOf(HttpRequestBuilder).y3i = function (builder) {
    this.h3d_1 = builder.h3d_1;
    return this.p3z(builder);
  };
  protoOf(HttpRequestBuilder).p3z = function (builder) {
    this.e3d_1 = builder.e3d_1;
    this.g3d_1 = builder.g3d_1;
    this.z3i(builder.g49());
    takeFrom_0(this.d3d_1, builder.d3d_1);
    this.d3d_1.n2r_1 = this.d3d_1.n2r_1;
    appendAll(this.f3d_1, builder.f3d_1);
    putAll(this.i3d_1, builder.i3d_1);
    return this;
  };
  protoOf(HttpRequestBuilder).q42 = function (key, capability) {
    var tmp = get_ENGINE_CAPABILITIES_KEY();
    var capabilities = this.i3d_1.v28(tmp, HttpRequestBuilder$HttpRequestBuilder$setCapability$lambda);
    // Inline function 'kotlin.collections.set' call
    capabilities.z2(key, capability);
  };
  protoOf(HttpRequestBuilder).c43 = function (key) {
    var tmp0_safe_receiver = this.i3d_1.q28(get_ENGINE_CAPABILITIES_KEY());
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.s2(key);
  };
  function url(_this__u8e3s4, scheme, host, port, path, block) {
    scheme = scheme === VOID ? null : scheme;
    host = host === VOID ? null : host;
    port = port === VOID ? null : port;
    path = path === VOID ? null : path;
    var tmp;
    if (block === VOID) {
      tmp = url$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    _init_properties_HttpRequest_kt__813lx1();
    set(_this__u8e3s4.d3d_1, scheme, host, port, path, block);
  }
  function headers(_this__u8e3s4, block) {
    _init_properties_HttpRequest_kt__813lx1();
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.b2o();
    block(this_0);
    return this_0;
  }
  function HttpRequest_0() {
  }
  function HttpRequestData(url, method, headers, body, executionContext, attributes) {
    this.d3i_1 = url;
    this.e3i_1 = method;
    this.f3i_1 = headers;
    this.g3i_1 = body;
    this.h3i_1 = executionContext;
    this.i3i_1 = attributes;
    var tmp0_safe_receiver = this.i3i_1.q28(get_ENGINE_CAPABILITIES_KEY());
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t2();
    this.j3i_1 = tmp1_elvis_lhs == null ? emptySet() : tmp1_elvis_lhs;
  }
  protoOf(HttpRequestData).toString = function () {
    return 'HttpRequestData(url=' + this.d3i_1.toString() + ', method=' + this.e3i_1.toString() + ')';
  };
  function HttpResponseData(statusCode, requestTime, headers, version, body, callContext) {
    this.i3f_1 = statusCode;
    this.j3f_1 = requestTime;
    this.k3f_1 = headers;
    this.l3f_1 = version;
    this.m3f_1 = body;
    this.n3f_1 = callContext;
    this.o3f_1 = GMTDate();
  }
  protoOf(HttpResponseData).toString = function () {
    return 'HttpResponseData=(statusCode=' + this.i3f_1.toString() + ')';
  };
  function ResponseAdapter() {
  }
  function isUpgradeRequest(_this__u8e3s4) {
    _init_properties_HttpRequest_kt__813lx1();
    return _this__u8e3s4.g3i_1 instanceof ClientUpgradeContent;
  }
  function url$lambda(_this__u8e3s4) {
    _init_properties_HttpRequest_kt__813lx1();
    return Unit$instance;
  }
  var properties_initialized_HttpRequest_kt_zh09pz;
  function _init_properties_HttpRequest_kt__813lx1() {
    var state = properties_initialized_HttpRequest_kt_zh09pz;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequest_kt_zh09pz = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ResponseAdapterAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(ResponseAdapter);
      var tmp_0 = !(null == null) && isInterface(null, ResponseAdapter);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(ResponseAdapter), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ResponseAdapterAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpRequest_kt_zh09pz = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpRequestPipeline$Phases$instance;
  function HttpRequestPipeline$Phases$getInstance() {
    HttpRequestPipeline$static_init();
    return HttpRequestPipeline$Phases$instance;
  }
  var HttpRequestPipeline$static_init_state;
  function HttpRequestPipeline$static_init() {
    var state = HttpRequestPipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpRequestPipeline);
    }
    HttpRequestPipeline$static_init_state = 0;
    try {
      if (HttpRequestPipeline$Phases$instance == null)
        new HttpRequestPipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpRequestPipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpRequestPipeline$Phases() {
    HttpRequestPipeline$Phases$instance = this;
    this.g3k_1 = new PipelinePhase('Before');
    this.h3k_1 = new PipelinePhase('State');
    this.i3k_1 = new PipelinePhase('Transform');
    this.j3k_1 = new PipelinePhase('Render');
    this.k3k_1 = new PipelinePhase('Send');
  }
  function HttpRequestPipeline(developmentMode) {
    HttpRequestPipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpRequestPipeline$static_init();
    Pipeline.call(this, [HttpRequestPipeline$Phases$getInstance().g3k_1, HttpRequestPipeline$Phases$getInstance().h3k_1, HttpRequestPipeline$Phases$getInstance().i3k_1, HttpRequestPipeline$Phases$getInstance().j3k_1, HttpRequestPipeline$Phases$getInstance().k3k_1]);
    this.p49_1 = developmentMode;
  }
  protoOf(HttpRequestPipeline).l2e = function () {
    return this.p49_1;
  };
  var HttpSendPipeline$Phases$instance;
  function HttpSendPipeline$Phases$getInstance() {
    HttpSendPipeline$static_init();
    return HttpSendPipeline$Phases$instance;
  }
  var HttpSendPipeline$static_init_state;
  function HttpSendPipeline$static_init() {
    var state = HttpSendPipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpSendPipeline);
    }
    HttpSendPipeline$static_init_state = 0;
    try {
      if (HttpSendPipeline$Phases$instance == null)
        new HttpSendPipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpSendPipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpSendPipeline$Phases() {
    HttpSendPipeline$Phases$instance = this;
    this.l3d_1 = new PipelinePhase('Before');
    this.m3d_1 = new PipelinePhase('State');
    this.n3d_1 = new PipelinePhase('Monitoring');
    this.o3d_1 = new PipelinePhase('Engine');
    this.p3d_1 = new PipelinePhase('Receive');
  }
  function HttpSendPipeline(developmentMode) {
    HttpSendPipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpSendPipeline$static_init();
    Pipeline.call(this, [HttpSendPipeline$Phases$getInstance().l3d_1, HttpSendPipeline$Phases$getInstance().m3d_1, HttpSendPipeline$Phases$getInstance().n3d_1, HttpSendPipeline$Phases$getInstance().o3d_1, HttpSendPipeline$Phases$getInstance().p3d_1]);
    this.x49_1 = developmentMode;
  }
  protoOf(HttpSendPipeline).l2e = function () {
    return this.x49_1;
  };
  function get_BodyTypeAttributeKey() {
    _init_properties_RequestBody_kt__bo3lwf();
    return BodyTypeAttributeKey;
  }
  var BodyTypeAttributeKey;
  var properties_initialized_RequestBody_kt_agyv1b;
  function _init_properties_RequestBody_kt__bo3lwf() {
    var state = properties_initialized_RequestBody_kt_agyv1b;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_RequestBody_kt_agyv1b = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'BodyTypeAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(TypeInfo);
      var tmp_0 = null instanceof TypeInfo;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(TypeInfo), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      BodyTypeAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_RequestBody_kt_agyv1b = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_RN_BYTES() {
    _init_properties_FormDataContent_kt__7tvkbr();
    return RN_BYTES;
  }
  var RN_BYTES;
  function FormDataContent(formData) {
    OutgoingContent$ByteArrayContent.call(this);
    this.z49_1 = formData;
    this.a4a_1 = toByteArray_0(formUrlEncode(this.z49_1));
    this.b4a_1 = fromInt(this.a4a_1.length);
    this.c4a_1 = withCharset(ContentType$Application$getInstance().m2h_1, Charsets$getInstance().n27_1);
  }
  protoOf(FormDataContent).n2t = function () {
    return this.b4a_1;
  };
  protoOf(FormDataContent).m2t = function () {
    return this.c4a_1;
  };
  protoOf(FormDataContent).o2t = function () {
    return this.a4a_1;
  };
  function MultiPartFormDataContent$MultiPartFormDataContent$rawParts$lambda($bytes) {
    return function () {
      // Inline function 'io.ktor.utils.io.core.buildPacket' call
      var builder = new Buffer();
      writeFully(builder, $bytes);
      return builder;
    };
  }
  function MultiPartFormDataContent$$writeToCOROUTINE$(_this__u8e3s4, channel, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l4a_1 = _this__u8e3s4;
    this.m4a_1 = channel;
  }
  protoOf(MultiPartFormDataContent$$writeToCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 25;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 21;
            this.r8_1 = 20;
            this.t4a_1 = this.l4a_1.c4b_1.t();
            this.q8_1 = 2;
            continue $sm;
          case 2:
            if (!this.t4a_1.u()) {
              this.q8_1 = 18;
              continue $sm;
            }

            this.s4a_1 = this.t4a_1.v();
            this.q8_1 = 3;
            suspendResult = writeFully_0(this.m4a_1, this.l4a_1.y4a_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.q8_1 = 4;
            suspendResult = writeFully_0(this.m4a_1, this.s4a_1.e4b_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.q8_1 = 5;
            suspendResult = writeFully_0(this.m4a_1, get_RN_BYTES(), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            var tmp0_subject = this.s4a_1;
            if (tmp0_subject instanceof PreparedPart$InputPart) {
              this.r4a_1 = this.s4a_1.l4b_1();
              this.q8_1 = 7;
              continue $sm;
            } else {
              if (tmp0_subject instanceof PreparedPart$ChannelPart) {
                this.q8_1 = 6;
                suspendResult = copyTo_0(this.s4a_1.i4b_1(), this.m4a_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                noWhenBranchMatchedException();
              }
            }

            break;
          case 6:
            this.o4a_1 = suspendResult;
            this.q8_1 = 16;
            continue $sm;
          case 7:
            this.q4a_1 = this.r4a_1;
            this.p4a_1 = null;
            this.q8_1 = 8;
            continue $sm;
          case 8:
            this.q8_1 = 9;
            continue $sm;
          case 9:
            this.r8_1 = 13;
            this.r8_1 = 12;
            var input = this.q4a_1;
            this.q8_1 = 10;
            suspendResult = copyTo_1(input, this.m4a_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.q8_1 = 11;
            continue $sm;
          case 11:
            this.r8_1 = 20;
            closeFinally(this.q4a_1, this.p4a_1);
            this.q8_1 = 15;
            continue $sm;
          case 12:
            this.r8_1 = 13;
            if (this.t8_1 instanceof Error) {
              var e = this.t8_1;
              this.p4a_1 = e;
              throw e;
            } else {
              throw this.t8_1;
            }

          case 13:
            this.r8_1 = 20;
            var t = this.t8_1;
            closeFinally(this.q4a_1, this.p4a_1);
            throw t;
          case 14:
            this.r8_1 = 20;
            closeFinally(this.q4a_1, this.p4a_1);
            if (false) {
              this.q8_1 = 7;
              continue $sm;
            }

            this.q8_1 = 15;
            continue $sm;
          case 15:
            this.o4a_1 = Unit$instance;
            this.q8_1 = 16;
            continue $sm;
          case 16:
            this.q8_1 = 17;
            suspendResult = writeFully_0(this.m4a_1, get_RN_BYTES(), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 17:
            this.q8_1 = 2;
            continue $sm;
          case 18:
            this.q8_1 = 19;
            suspendResult = writeFully_0(this.m4a_1, this.l4a_1.z4a_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 19:
            this.r8_1 = 25;
            this.q8_1 = 23;
            continue $sm;
          case 20:
            this.r8_1 = 21;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              close(this.m4a_1, cause);
              this.r8_1 = 25;
              this.q8_1 = 23;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 21:
            this.r8_1 = 25;
            this.n4a_1 = this.t8_1;
            this.q8_1 = 22;
            suspendResult = this.m4a_1.w1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 22:
            throw this.n4a_1;
          case 23:
            this.r8_1 = 25;
            this.q8_1 = 24;
            suspendResult = this.m4a_1.w1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 24:
            return Unit$instance;
          case 25:
            throw this.t8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.r8_1 === 25) {
          throw e_0;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e_0;
        }
      }
     while (true);
  };
  function MultiPartFormDataContent(parts, boundary, contentType) {
    boundary = boundary === VOID ? generateBoundary() : boundary;
    contentType = contentType === VOID ? ContentType$MultiPart$getInstance().p2i_1.p2j('boundary', boundary) : contentType;
    OutgoingContent$WriteChannelContent.call(this);
    this.v4a_1 = parts;
    this.w4a_1 = boundary;
    this.x4a_1 = contentType;
    this.y4a_1 = toByteArray_0('--' + this.w4a_1 + '\r\n');
    this.z4a_1 = toByteArray_0('--' + this.w4a_1 + '--\r\n');
    this.a4b_1 = this.z4a_1.length;
    this.b4b_1 = imul(get_RN_BYTES().length, 2) + this.y4a_1.length | 0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.v4a_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var headersBuilder = BytePacketBuilder();
      var _iterator__ex2g4s_0 = item.h2v_1.w2a().t();
      while (_iterator__ex2g4s_0.u()) {
        var _destruct__k2r9zo = _iterator__ex2g4s_0.v();
        // Inline function 'kotlin.collections.component1' call
        var key = _destruct__k2r9zo.m1();
        // Inline function 'kotlin.collections.component2' call
        var values = _destruct__k2r9zo.n1();
        writeText(headersBuilder, key + ': ' + joinToString(values, '; '));
        writeFully(headersBuilder, get_RN_BYTES());
      }
      var tmp0_safe_receiver = item.h2v_1.qd('Content-Length');
      var bodySize = tmp0_safe_receiver == null ? null : toLong(tmp0_safe_receiver);
      var tmp;
      if (item instanceof PartData$FileItem) {
        var headers = readByteArray(build(headersBuilder));
        var tmp_0;
        if (bodySize == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.Long.plus' call
          var other = this.b4b_1;
          tmp_0 = add(bodySize, fromInt(other));
        }
        var tmp3_safe_receiver = tmp_0;
        var tmp_1;
        if (tmp3_safe_receiver == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.Long.plus' call
          var other_0 = headers.length;
          tmp_1 = add(tmp3_safe_receiver, fromInt(other_0));
        }
        var size = tmp_1;
        tmp = new PreparedPart$ChannelPart(headers, item.r4b_1, size);
      } else {
        if (item instanceof PartData$BinaryItem) {
          var headers_0 = readByteArray(build(headersBuilder));
          var tmp_2;
          if (bodySize == null) {
            tmp_2 = null;
          } else {
            // Inline function 'kotlin.Long.plus' call
            var other_1 = this.b4b_1;
            tmp_2 = add(bodySize, fromInt(other_1));
          }
          var tmp5_safe_receiver = tmp_2;
          var tmp_3;
          if (tmp5_safe_receiver == null) {
            tmp_3 = null;
          } else {
            // Inline function 'kotlin.Long.plus' call
            var other_2 = headers_0.length;
            tmp_3 = add(tmp5_safe_receiver, fromInt(other_2));
          }
          var size_0 = tmp_3;
          tmp = new PreparedPart$InputPart(headers_0, item.z2u_1, size_0);
        } else {
          if (item instanceof PartData$FormItem) {
            // Inline function 'io.ktor.utils.io.core.buildPacket' call
            var builder = new Buffer();
            writeText(builder, item.t2u_1);
            var bytes = readByteArray(builder);
            var provider = MultiPartFormDataContent$MultiPartFormDataContent$rawParts$lambda(bytes);
            if (bodySize == null) {
              writeText(headersBuilder, 'Content-Length' + ': ' + bytes.length);
              writeFully(headersBuilder, get_RN_BYTES());
            }
            var headers_1 = readByteArray(build(headersBuilder));
            var size_1 = (bytes.length + this.b4b_1 | 0) + headers_1.length | 0;
            tmp = new PreparedPart$InputPart(headers_1, provider, fromInt(size_1));
          } else {
            if (item instanceof PartData$BinaryChannelItem) {
              var headers_2 = readByteArray(build(headersBuilder));
              var tmp_4;
              if (bodySize == null) {
                tmp_4 = null;
              } else {
                // Inline function 'kotlin.Long.plus' call
                var other_3 = this.b4b_1;
                tmp_4 = add(bodySize, fromInt(other_3));
              }
              var tmp7_safe_receiver = tmp_4;
              var tmp_5;
              if (tmp7_safe_receiver == null) {
                tmp_5 = null;
              } else {
                // Inline function 'kotlin.Long.plus' call
                var other_4 = headers_2.length;
                tmp_5 = add(tmp7_safe_receiver, fromInt(other_4));
              }
              var size_2 = tmp_5;
              tmp = new PreparedPart$ChannelPart(headers_2, item.f2v_1, size_2);
            } else {
              noWhenBranchMatchedException();
            }
          }
        }
      }
      var tmp$ret$2 = tmp;
      destination.c1(tmp$ret$2);
    }
    this.c4b_1 = destination;
    this.d4b_1 = null;
    var rawLength = new Long(0, 0);
    var _iterator__ex2g4s_1 = this.c4b_1.t();
    $l$loop: while (_iterator__ex2g4s_1.u()) {
      var part = _iterator__ex2g4s_1.v();
      var size_3 = part.f4b_1;
      if (size_3 == null) {
        rawLength = null;
        break $l$loop;
      }
      var tmp0_safe_receiver_0 = rawLength;
      rawLength = tmp0_safe_receiver_0 == null ? null : add(tmp0_safe_receiver_0, size_3);
    }
    if (!(rawLength == null)) {
      var tmp0 = rawLength;
      // Inline function 'kotlin.Long.plus' call
      var other_5 = this.a4b_1;
      rawLength = add(tmp0, fromInt(other_5));
    }
    this.d4b_1 = rawLength;
  }
  protoOf(MultiPartFormDataContent).m2t = function () {
    return this.x4a_1;
  };
  protoOf(MultiPartFormDataContent).n2t = function () {
    return this.d4b_1;
  };
  protoOf(MultiPartFormDataContent).o2v = function (channel, $completion) {
    return (new MultiPartFormDataContent$$writeToCOROUTINE$(this, channel, $completion)).y8();
  };
  function generateBoundary() {
    _init_properties_FormDataContent_kt__7tvkbr();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this_0.q(toString_1(Random$Default$getInstance().jg(), 16));
      }
       while (inductionVariable < 32);
    var tmp$ret$0 = this_0.toString();
    return take(tmp$ret$0, 70);
  }
  function PreparedPart$InputPart(headers, provider, size) {
    PreparedPart.call(this, headers, size);
    this.l4b_1 = provider;
  }
  function PreparedPart$ChannelPart(headers, provider, size) {
    PreparedPart.call(this, headers, size);
    this.i4b_1 = provider;
  }
  function PreparedPart(headers, size) {
    this.e4b_1 = headers;
    this.f4b_1 = size;
  }
  function copyTo_1(_this__u8e3s4, channel, $completion) {
    return writePacket(channel, _this__u8e3s4, $completion);
  }
  var properties_initialized_FormDataContent_kt_w3e0rf;
  function _init_properties_FormDataContent_kt__7tvkbr() {
    var state = properties_initialized_FormDataContent_kt_w3e0rf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_FormDataContent_kt_w3e0rf = 0;
    try {
      RN_BYTES = toByteArray_0('\r\n');
    } catch ($p) {
      var reason = $p;
      properties_initialized_FormDataContent_kt_w3e0rf = 2;
      staticInitializationFailure(reason);
    }
  }
  function FormBuilder() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.s4b_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(FormBuilder).t4b = function (key, value, headers) {
    var tmp0 = this.s4b_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new FormPart(key, value, headers);
    tmp0.c1(element);
  };
  protoOf(FormBuilder).u4b = function (key, value, headers, $super) {
    headers = headers === VOID ? Headers$Companion$getInstance().v2n_1 : headers;
    var tmp;
    if ($super === VOID) {
      this.t4b(key, value, headers);
      tmp = Unit$instance;
    } else {
      tmp = $super.t4b.call(this, key, value, headers);
    }
    return tmp;
  };
  protoOf(FormBuilder).v4b = function (key, value, headers) {
    var tmp0 = this.s4b_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new FormPart(key, value, headers);
    tmp0.c1(element);
  };
  protoOf(FormBuilder).w4b = function () {
    return this.s4b_1;
  };
  function formData(values) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var inductionVariable = 0;
    var last = values.length;
    while (inductionVariable < last) {
      var element = values[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = element.fg();
      var value = element.gg();
      var headers = element.a4c();
      // Inline function 'kotlin.apply' call
      var this_0 = new HeadersBuilder();
      this_0.g2b('Content-Disposition', 'form-data; name=' + quoteForMultipart(key));
      this_0.h2b(headers);
      var partHeaders = this_0;
      var tmp;
      if (typeof value === 'string') {
        tmp = new PartData$FormItem(value, formData$lambda, partHeaders.t2j());
      } else {
        if (isNumber(value)) {
          var tmp_0 = toString(value);
          tmp = new PartData$FormItem(tmp_0, formData$lambda_0, partHeaders.t2j());
        } else {
          if (typeof value === 'boolean') {
            var tmp_1 = value.toString();
            tmp = new PartData$FormItem(tmp_1, formData$lambda_1, partHeaders.t2j());
          } else {
            if (isByteArray(value)) {
              partHeaders.g2b('Content-Length', value.length.toString());
              var tmp_2 = formData$lambda_2(value);
              tmp = new PartData$BinaryItem(tmp_2, formData$lambda_3, partHeaders.t2j());
            } else {
              if (isInterface(value, Source)) {
                if (value instanceof Buffer) {
                  partHeaders.g2b('Content-Length', get_remaining(value).toString());
                }
                var tmp_3 = formData$lambda_4(value);
                tmp = new PartData$BinaryItem(tmp_3, formData$lambda_5(value), partHeaders.t2j());
              } else {
                if (value instanceof InputProvider) {
                  var size = value.d4c_1;
                  if (!(size == null)) {
                    partHeaders.g2b('Content-Length', size.toString());
                  }
                  tmp = new PartData$BinaryItem(value.e4c_1, formData$lambda_6, partHeaders.t2j());
                } else {
                  if (value instanceof ChannelProvider) {
                    var size_0 = value.b4c_1;
                    if (!(size_0 == null)) {
                      partHeaders.g2b('Content-Length', size_0.toString());
                    }
                    tmp = new PartData$BinaryChannelItem(value.c4c_1, partHeaders.t2j());
                  } else {
                    // Inline function 'kotlin.error' call
                    var message = 'Unknown form content type: ' + toString(value);
                    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                  }
                }
              }
            }
          }
        }
      }
      var part = tmp;
      // Inline function 'kotlin.collections.plusAssign' call
      result.c1(part);
    }
    return result;
  }
  function FormPart(key, value, headers) {
    headers = headers === VOID ? Headers$Companion$getInstance().v2n_1 : headers;
    this.x4b_1 = key;
    this.y4b_1 = value;
    this.z4b_1 = headers;
  }
  protoOf(FormPart).fg = function () {
    return this.x4b_1;
  };
  protoOf(FormPart).gg = function () {
    return this.y4b_1;
  };
  protoOf(FormPart).a4c = function () {
    return this.z4b_1;
  };
  protoOf(FormPart).toString = function () {
    return 'FormPart(' + 'key=' + this.x4b_1 + ', ' + 'value=' + toString(this.y4b_1) + ', ' + 'headers=' + toString(this.z4b_1) + ')';
  };
  protoOf(FormPart).hashCode = function () {
    var result = getStringHashCode(this.x4b_1);
    result = imul(result, 31) + hashCode(this.y4b_1) | 0;
    result = imul(result, 31) + hashCode(this.z4b_1) | 0;
    return result;
  };
  protoOf(FormPart).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof FormPart))
      return false;
    if (!(this.x4b_1 === other.x4b_1))
      return false;
    if (!equals(this.y4b_1, other.y4b_1))
      return false;
    if (!equals(this.z4b_1, other.z4b_1))
      return false;
    return true;
  };
  function InputProvider() {
  }
  function ChannelProvider() {
  }
  function quoteForMultipart(_this__u8e3s4) {
    return isQuoted(_this__u8e3s4) ? _this__u8e3s4 : quote(_this__u8e3s4);
  }
  function formData$lambda() {
    return Unit$instance;
  }
  function formData$lambda_0() {
    return Unit$instance;
  }
  function formData$lambda_1() {
    return Unit$instance;
  }
  function formData$lambda_2($value) {
    return function () {
      return ByteReadPacket($value);
    };
  }
  function formData$lambda_3() {
    return Unit$instance;
  }
  function formData$lambda_4($value) {
    return function () {
      return $value.g18();
    };
  }
  function formData$lambda_5($value) {
    return function () {
      $value.g4();
      return Unit$instance;
    };
  }
  function formData$lambda_6() {
    return Unit$instance;
  }
  function header(_this__u8e3s4, key, value) {
    var tmp;
    if (value == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      _this__u8e3s4.b2o().g2b(key, toString(value));
      tmp = Unit$instance;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? Unit$instance : tmp1_elvis_lhs;
  }
  function DefaultHttpResponse(call, responseData) {
    HttpResponse.call(this);
    this.f4c_1 = call;
    this.g4c_1 = responseData.n3f_1;
    this.h4c_1 = responseData.i3f_1;
    this.i4c_1 = responseData.l3f_1;
    this.j4c_1 = responseData.j3f_1;
    this.k4c_1 = responseData.o3f_1;
    var tmp = responseData.m3f_1;
    var tmp0_elvis_lhs = isInterface(tmp, ByteReadChannel) ? tmp : null;
    this.l4c_1 = tmp0_elvis_lhs == null ? ByteReadChannel$Companion$getInstance().t1z_1 : tmp0_elvis_lhs;
    this.m4c_1 = responseData.k3f_1;
  }
  protoOf(DefaultHttpResponse).w3e = function () {
    return this.f4c_1;
  };
  protoOf(DefaultHttpResponse).n1a = function () {
    return this.g4c_1;
  };
  protoOf(DefaultHttpResponse).y3e = function () {
    return this.h4c_1;
  };
  protoOf(DefaultHttpResponse).z3e = function () {
    return this.i4c_1;
  };
  protoOf(DefaultHttpResponse).a3f = function () {
    return this.j4c_1;
  };
  protoOf(DefaultHttpResponse).b3f = function () {
    return this.k4c_1;
  };
  protoOf(DefaultHttpResponse).x3e = function () {
    return this.l4c_1;
  };
  protoOf(DefaultHttpResponse).b2o = function () {
    return this.m4c_1;
  };
  function HttpResponse() {
  }
  protoOf(HttpResponse).toString = function () {
    return 'HttpResponse[' + get_request(this).f3f().toString() + ', ' + this.y3e().toString() + ']';
  };
  function get_request(_this__u8e3s4) {
    return _this__u8e3s4.w3e().r3e();
  }
  function bodyAsText(_this__u8e3s4, fallbackCharset, $completion) {
    fallbackCharset = fallbackCharset === VOID ? Charsets$getInstance().n27_1 : fallbackCharset;
    return (new $bodyAsTextCOROUTINE$(_this__u8e3s4, fallbackCharset, $completion)).y8();
  }
  function $bodyAsTextCOROUTINE$(_this__u8e3s4, fallbackCharset, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v4c_1 = _this__u8e3s4;
    this.w4c_1 = fallbackCharset;
  }
  protoOf($bodyAsTextCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            var tmp0_elvis_lhs = charset_0(this.v4c_1);
            var originCharset = tmp0_elvis_lhs == null ? this.w4c_1 : tmp0_elvis_lhs;
            this.x4c_1 = originCharset.e28();
            var this_0 = this.v4c_1;
            this.q8_1 = 1;
            var tmp_0 = this_0.w3e();
            var tmp_1 = getKClass(Source);
            var tmp_2 = !(null == null) && isInterface(null, Source);
            var tmp_3;
            try {
              tmp_3 = createKType(getKClass(Source), arrayOf([]), false);
            } catch ($p) {
              var tmp_4;
              if ($p instanceof Error) {
                var _unused_var__etf5q3 = $p;
                tmp_4 = null;
              } else {
                throw $p;
              }
              tmp_3 = tmp_4;
            }

            suspendResult = tmp_0.v3e(new TypeInfo(tmp_1, tmp_2, tmp_3), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp_5 = ensureNotNull(suspendResult);
            var input = isInterface(tmp_5, Source) ? tmp_5 : THROW_CCE();
            return decode(this.x4c_1, input);
          case 2:
            throw this.t8_1;
        }
      } catch ($p_0) {
        var e = $p_0;
        if (this.r8_1 === 2) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  var HttpResponsePipeline$Phases$instance;
  function HttpResponsePipeline$Phases$getInstance() {
    HttpResponsePipeline$static_init();
    return HttpResponsePipeline$Phases$instance;
  }
  var HttpResponsePipeline$static_init_state;
  function HttpResponsePipeline$static_init() {
    var state = HttpResponsePipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpResponsePipeline);
    }
    HttpResponsePipeline$static_init_state = 0;
    try {
      if (HttpResponsePipeline$Phases$instance == null)
        new HttpResponsePipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpResponsePipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpResponsePipeline$Phases() {
    HttpResponsePipeline$Phases$instance = this;
    this.b3e_1 = new PipelinePhase('Receive');
    this.c3e_1 = new PipelinePhase('Parse');
    this.d3e_1 = new PipelinePhase('Transform');
    this.e3e_1 = new PipelinePhase('State');
    this.f3e_1 = new PipelinePhase('After');
  }
  function HttpResponsePipeline(developmentMode) {
    HttpResponsePipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpResponsePipeline$static_init();
    Pipeline.call(this, [HttpResponsePipeline$Phases$getInstance().b3e_1, HttpResponsePipeline$Phases$getInstance().c3e_1, HttpResponsePipeline$Phases$getInstance().d3e_1, HttpResponsePipeline$Phases$getInstance().e3e_1, HttpResponsePipeline$Phases$getInstance().f3e_1]);
    this.f4d_1 = developmentMode;
  }
  protoOf(HttpResponsePipeline).l2e = function () {
    return this.f4d_1;
  };
  var HttpReceivePipeline$Phases$instance;
  function HttpReceivePipeline$Phases$getInstance() {
    HttpReceivePipeline$static_init();
    return HttpReceivePipeline$Phases$instance;
  }
  var HttpReceivePipeline$static_init_state;
  function HttpReceivePipeline$static_init() {
    var state = HttpReceivePipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpReceivePipeline);
    }
    HttpReceivePipeline$static_init_state = 0;
    try {
      if (HttpReceivePipeline$Phases$instance == null)
        new HttpReceivePipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpReceivePipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpReceivePipeline$Phases() {
    HttpReceivePipeline$Phases$instance = this;
    this.a3l_1 = new PipelinePhase('Before');
    this.b3l_1 = new PipelinePhase('State');
    this.c3l_1 = new PipelinePhase('After');
  }
  function HttpReceivePipeline(developmentMode) {
    HttpReceivePipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpReceivePipeline$static_init();
    Pipeline.call(this, [HttpReceivePipeline$Phases$getInstance().a3l_1, HttpReceivePipeline$Phases$getInstance().b3l_1, HttpReceivePipeline$Phases$getInstance().c3l_1]);
    this.n4d_1 = developmentMode;
  }
  protoOf(HttpReceivePipeline).l2e = function () {
    return this.n4d_1;
  };
  function HttpResponseContainer(expectedType, response) {
    this.a3g_1 = expectedType;
    this.b3g_1 = response;
  }
  protoOf(HttpResponseContainer).fg = function () {
    return this.a3g_1;
  };
  protoOf(HttpResponseContainer).gg = function () {
    return this.b3g_1;
  };
  protoOf(HttpResponseContainer).toString = function () {
    return 'HttpResponseContainer(' + 'expectedType=' + this.a3g_1.toString() + ', ' + 'response=' + toString(this.b3g_1) + ')';
  };
  protoOf(HttpResponseContainer).hashCode = function () {
    var result = this.a3g_1.hashCode();
    result = imul(result, 31) + hashCode(this.b3g_1) | 0;
    return result;
  };
  protoOf(HttpResponseContainer).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpResponseContainer))
      return false;
    if (!this.a3g_1.equals(other.a3g_1))
      return false;
    if (!equals(this.b3g_1, other.b3g_1))
      return false;
    return true;
  };
  function HttpStatement$$fetchResponseCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w4d_1 = _this__u8e3s4;
  }
  protoOf(HttpStatement$$fetchResponseCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 7;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 6;
            var builder = (new HttpRequestBuilder()).y3i(this.w4d_1.a4e_1);
            this.q8_1 = 2;
            suspendResult = this.w4d_1.b4e_1.g3e(builder, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.z4d_1 = suspendResult;
            this.q8_1 = 3;
            suspendResult = save(this.z4d_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.y4d_1 = suspendResult.d3c();
            this.q8_1 = 4;
            suspendResult = this.w4d_1.c4e(this.z4d_1.d3c(), null, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            return this.y4d_1;
          case 5:
            return this.x4d_1;
          case 6:
            this.r8_1 = 7;
            if (this.t8_1 instanceof CancellationException) {
              var cause = this.t8_1;
              throw unwrapCancellationException(cause);
            } else {
              throw this.t8_1;
            }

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
  function HttpStatement(builder, client) {
    this.a4e_1 = builder;
    this.b4e_1 = client;
  }
  protoOf(HttpStatement).d4e = function ($completion) {
    return this.e4e($completion);
  };
  protoOf(HttpStatement).e4e = function ($completion) {
    return (new HttpStatement$$fetchResponseCOROUTINE$(this, $completion)).y8();
  };
  protoOf(HttpStatement).c4e = function (_this__u8e3s4, cause, $completion) {
    var tmp = get_job(_this__u8e3s4.n1a());
    var job = isInterface(tmp, CompletableJob) ? tmp : THROW_CCE();
    // Inline function 'kotlin.runCatching' call
    var tmp_0;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = engineContentForCleanup(_this__u8e3s4);
      tmp_0 = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_1 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp_0 = tmp_1;
    }
    // Inline function 'kotlin.Result.getOrNull' call
    var this_0 = tmp_0;
    var content = Result$__get_isFailure__impl__57ml9p(this_0) ? null : Result$__get_value__impl__988e58(this_0);
    if (cause == null) {
      var contentIsClosedForRead = (content == null ? null : content.r1x()) === true;
      var contentCloseCause = content == null ? null : content.c1w();
      if (contentIsClosedForRead && contentCloseCause == null) {
        job.f1h();
      } else {
        // Inline function 'io.ktor.client.statement.toCancellationException' call
        var message = 'Response body was abandoned';
        var tmp0_elvis_lhs = contentCloseCause instanceof CancellationException ? contentCloseCause : null;
        var tmp$ret$5 = tmp0_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$(message, contentCloseCause) : tmp0_elvis_lhs;
        job.w1b(tmp$ret$5);
      }
    } else {
      // Inline function 'io.ktor.client.statement.toCancellationException' call
      var message_0 = 'Exception occurred during request execution';
      var tmp0_elvis_lhs_0 = cause instanceof CancellationException ? cause : null;
      var tmp$ret$6 = tmp0_elvis_lhs_0 == null ? CancellationException$CancellationException_init_$Create$(message_0, cause) : tmp0_elvis_lhs_0;
      job.w1b(tmp$ret$6);
    }
    // Inline function 'kotlin.runCatching' call
    try {
      var tmp_2;
      if (content == null) {
        tmp_2 = null;
      } else {
        cancel_1(content);
        tmp_2 = Unit$instance;
      }
      // Inline function 'kotlin.Result$Companion.success' call
      var value_0 = tmp_2;
      Result$__init__impl__6qmjmw(value_0);
    } catch ($p_0) {
      if ($p_0 instanceof Error) {
        var e_0 = $p_0;
        // Inline function 'kotlin.Result$Companion.failure' call
        Result$__init__impl__6qmjmw(createFailure(e_0));
      } else {
        throw $p_0;
      }
    }
    return job.t1b($completion);
  };
  protoOf(HttpStatement).toString = function () {
    return 'HttpStatement[' + this.a4e_1.d3d_1.toString() + ']';
  };
  function engineContentForCleanup(_this__u8e3s4) {
    if (get_isSaved(_this__u8e3s4))
      return ByteReadChannel$Companion$getInstance().t1z_1;
    var origin = resolveOrigin(_this__u8e3s4);
    var tmp;
    if (origin instanceof DefaultHttpResponse) {
      tmp = origin.l4c_1;
    } else {
      if (origin instanceof SavedHttpResponse) {
        tmp = ByteReadChannel$Companion$getInstance().t1z_1;
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function observable(_this__u8e3s4, context, contentLength, listener) {
    return writer(GlobalScope$instance, context, true, observable$slambda_0(_this__u8e3s4, listener, contentLength, null)).p1z_1;
  }
  function observable$slambda($this_observable, $listener, $contentLength, resultContinuation) {
    this.n4e_1 = $this_observable;
    this.o4e_1 = $listener;
    this.p4e_1 = $contentLength;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(observable$slambda).p30 = function ($this$writer, $completion) {
    return this.q30($this$writer, $completion).y8();
  };
  protoOf(observable$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p30(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(observable$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 16;
            this.w4e_1 = get_ByteArrayPool();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.s4e_1 = this.w4e_1;
            this.r4e_1 = this.s4e_1.b28();
            this.q8_1 = 2;
            continue $sm;
          case 2:
            this.q8_1 = 3;
            continue $sm;
          case 3:
            this.r8_1 = 15;
            this.v4e_1 = this.r4e_1;
            this.t4e_1 = new Long(0, 0);
            this.q8_1 = 4;
            continue $sm;
          case 4:
            if (!!this.n4e_1.r1x()) {
              this.q8_1 = 9;
              continue $sm;
            }

            this.q8_1 = 5;
            suspendResult = readAvailable(this.n4e_1, this.v4e_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.u4e_1 = suspendResult;
            if (this.u4e_1 <= 0) {
              this.q8_1 = 4;
              continue $sm;
            } else {
              this.q8_1 = 6;
              continue $sm;
            }

          case 6:
            this.q8_1 = 7;
            suspendResult = writeFully_0(this.q4e_1.k25_1, this.v4e_1, 0, this.u4e_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            var tmp0 = this.t4e_1;
            var other = this.u4e_1;
            this.t4e_1 = add(tmp0, fromInt(other));
            this.q8_1 = 8;
            suspendResult = this.o4e_1.e3h(this.t4e_1, this.p4e_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            this.q8_1 = 4;
            continue $sm;
          case 9:
            var closedCause = this.n4e_1.c1w();
            close(this.q4e_1.k25_1, closedCause);
            if (closedCause == null && equalsLong(this.t4e_1, new Long(0, 0))) {
              this.q8_1 = 10;
              suspendResult = this.o4e_1.e3h(this.t4e_1, this.p4e_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 11;
              continue $sm;
            }

          case 10:
            this.q8_1 = 11;
            continue $sm;
          case 11:
            this.r8_1 = 16;
            this.q8_1 = 12;
            continue $sm;
          case 12:
            this.r8_1 = 16;
            this.s4e_1.c28(this.r4e_1);
            this.q8_1 = 14;
            continue $sm;
          case 13:
            this.r8_1 = 16;
            this.s4e_1.c28(this.r4e_1);
            if (false) {
              this.q8_1 = 1;
              continue $sm;
            }

            this.q8_1 = 14;
            continue $sm;
          case 14:
            return Unit$instance;
          case 15:
            this.r8_1 = 16;
            var t = this.t8_1;
            this.s4e_1.c28(this.r4e_1);
            throw t;
          case 16:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 16) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(observable$slambda).q30 = function ($this$writer, completion) {
    var i = new observable$slambda(this.n4e_1, this.o4e_1, this.p4e_1, completion);
    i.q4e_1 = $this$writer;
    return i;
  };
  function observable$slambda_0($this_observable, $listener, $contentLength, resultContinuation) {
    var i = new observable$slambda($this_observable, $listener, $contentLength, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.p30($this$writer, $completion);
    }, 1);
  }
  function get_HttpRequestCreated() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpRequestCreated;
  }
  var HttpRequestCreated;
  function get_HttpRequestIsReadyForSending() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpRequestIsReadyForSending;
  }
  var HttpRequestIsReadyForSending;
  function get_HttpResponseReceived() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseReceived;
  }
  var HttpResponseReceived;
  function get_HttpResponseReceiveFailed() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseReceiveFailed;
  }
  var HttpResponseReceiveFailed;
  function get_HttpResponseCancelled() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseCancelled;
  }
  var HttpResponseCancelled;
  function HttpResponseReceiveFail(response, cause) {
    this.x4e_1 = response;
    this.y4e_1 = cause;
  }
  var properties_initialized_ClientEvents_kt_rdee4m;
  function _init_properties_ClientEvents_kt__xuvbz8() {
    var state = properties_initialized_ClientEvents_kt_rdee4m;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ClientEvents_kt_rdee4m = 0;
    try {
      HttpRequestCreated = new EventDefinition();
      HttpRequestIsReadyForSending = new EventDefinition();
      HttpResponseReceived = new EventDefinition();
      HttpResponseReceiveFailed = new EventDefinition();
      HttpResponseCancelled = new EventDefinition();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ClientEvents_kt_rdee4m = 2;
      staticInitializationFailure(reason);
    }
  }
  var EmptyContent$instance;
  function EmptyContent$getInstance() {
    if (EmptyContent$instance == null)
      new EmptyContent();
    return EmptyContent$instance;
  }
  function EmptyContent() {
    EmptyContent$instance = this;
    OutgoingContent$NoContent.call(this);
    this.a4f_1 = new Long(0, 0);
  }
  protoOf(EmptyContent).n2t = function () {
    return this.a4f_1;
  };
  protoOf(EmptyContent).toString = function () {
    return 'EmptyContent';
  };
  protoOf(EmptyContent).hashCode = function () {
    return 1450860306;
  };
  protoOf(EmptyContent).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof EmptyContent))
      return false;
    return true;
  };
  function get_DecompressionListAttribute() {
    _init_properties_HeadersUtils_kt__fb6dxx();
    return DecompressionListAttribute;
  }
  var DecompressionListAttribute;
  function dropCompressionHeaders(_this__u8e3s4, method, attributes, alwaysRemove) {
    alwaysRemove = alwaysRemove === VOID ? false : alwaysRemove;
    _init_properties_HeadersUtils_kt__fb6dxx();
    if (method.equals(HttpMethod$Companion$getInstance().h2o_1) || method.equals(HttpMethod$Companion$getInstance().i2o_1))
      return Unit$instance;
    var header = _this__u8e3s4.qd('Content-Encoding');
    if (header == null) {
      if (!alwaysRemove)
        return Unit$instance;
    } else {
      var tmp = get_DecompressionListAttribute();
      attributes.v28(tmp, dropCompressionHeaders$lambda).c1(header);
    }
    _this__u8e3s4.j2b('Content-Encoding');
    _this__u8e3s4.j2b('Content-Length');
  }
  function dropCompressionHeaders$lambda() {
    _init_properties_HeadersUtils_kt__fb6dxx();
    // Inline function 'kotlin.collections.mutableListOf' call
    return ArrayList$ArrayList_init_$Create$();
  }
  var properties_initialized_HeadersUtils_kt_8c3zal;
  function _init_properties_HeadersUtils_kt__fb6dxx() {
    var state = properties_initialized_HeadersUtils_kt_8c3zal;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HeadersUtils_kt_8c3zal = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'DecompressionListAttribute';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtMutableList);
      var tmp_0 = !(null == null) && isInterface(null, KtMutableList);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtMutableList), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().xb(), arrayOf([]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      DecompressionListAttribute = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HeadersUtils_kt_8c3zal = 2;
      staticInitializationFailure(reason);
    }
  }
  function buildHeaders(block) {
    var tmp;
    if (block === VOID) {
      tmp = buildHeaders$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    // Inline function 'kotlin.apply' call
    var this_0 = new HeadersBuilder();
    block(this_0);
    return this_0.t2j();
  }
  function buildHeaders$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var FetchOptions$Companion$instance;
  function FetchOptions$Companion$getInstance() {
    FetchOptions$static_init();
    return FetchOptions$Companion$instance;
  }
  var FetchOptions$static_init_state;
  function FetchOptions$static_init() {
    var state = FetchOptions$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(FetchOptions);
    }
    FetchOptions$static_init_state = 0;
    try {
      if (FetchOptions$Companion$instance == null)
        new FetchOptions$Companion();
    } catch ($p) {
      var reason = $p;
      FetchOptions$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function FetchOptions$Companion() {
    FetchOptions$Companion$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'FetchOptions';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(FetchOptions);
    var tmp_0 = null instanceof FetchOptions;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(FetchOptions), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.b4f_1 = new AttributeKey(name, tmp$ret$1);
  }
  function FetchOptions(requestInit) {
    FetchOptions$Companion$getInstance();
    FetchOptions$static_init();
    this.c4f_1 = requestInit;
  }
  function get_initHook() {
    return initHook;
  }
  var initHook;
  var Js$instance;
  function Js() {
  }
  protoOf(Js).d4f = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new JsClientEngineConfig();
    block(this_0);
    return new JsClientEngine(this_0);
  };
  protoOf(Js).h3e = function (block) {
    return this.d4f(block);
  };
  protoOf(Js).toString = function () {
    return 'Js';
  };
  protoOf(Js).hashCode = function () {
    return -527824213;
  };
  protoOf(Js).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Js))
      return false;
    return true;
  };
  function JsClientEngineConfig$JsClientEngineConfig$requestInit$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function JsClientEngineConfig() {
    HttpClientEngineConfig.call(this);
    this.i4f_1 = JsClientEngineConfig$JsClientEngineConfig$requestInit$lambda;
    this.j4f_1 = JsClientEngineConfig$fetch$ref();
    this.k4f_1 = Object.create(null);
  }
  function initHook$init$() {
    engines$getInstance().m4f(Js$instance);
    return Unit$instance;
  }
  function JsClientEngine$createWebSocket($this, urlString_capturingHack, headers, $completion) {
    return (new JsClientEngine$$createWebSocketCOROUTINE$($this, urlString_capturingHack, headers, $completion)).y8();
  }
  function JsClientEngine$executeWebSocketRequest($this, request, callContext, $completion) {
    return (new JsClientEngine$$executeWebSocketRequestCOROUTINE$($this, request, callContext, $completion)).y8();
  }
  function JsClientEngine$JsClientEngine$execute$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function JsClientEngine$createWebSocket$headers_capturingHack$1() {
  }
  function JsClientEngine$JsClientEngine$createWebSocket$lambda($headers_capturingHack) {
    return function (name, values) {
      $headers_capturingHack[name] = joinToString(values, ',');
      return Unit$instance;
    };
  }
  function JsClientEngine$$executeCOROUTINE$(_this__u8e3s4, data, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z4g_1 = _this__u8e3s4;
    this.a4h_1 = data;
  }
  protoOf(JsClientEngine$$executeCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            this.q8_1 = 1;
            suspendResult = callContext(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.b4h_1 = suspendResult;
            this.d4h_1 = this.a4h_1.i3i_1.p28(get_CLIENT_CONFIG());
            if (isUpgradeRequest(this.a4h_1)) {
              this.q8_1 = 5;
              suspendResult = JsClientEngine$executeWebSocketRequest(this.z4g_1, this.a4h_1, this.b4h_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 2;
              continue $sm;
            }

          case 2:
            this.c4h_1 = GMTDate();
            this.q8_1 = 3;
            suspendResult = ktor_toRaw(this.a4h_1, this.d4h_1, this.b4h_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var rawRequest = suspendResult;
            var tmp0_safe_receiver = this.a4h_1.i3i_1.q28(FetchOptions$Companion$getInstance().b4f_1);
            var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.c4f_1;
            var tmp_0;
            if (tmp1_elvis_lhs == null) {
              tmp_0 = JsClientEngine$JsClientEngine$execute$lambda;
            } else {
              tmp_0 = tmp1_elvis_lhs;
            }

            var fetchOptions = tmp_0;
            this.q8_1 = 4;
            suspendResult = commonFetch(this.a4h_1.d3i_1.toString(), rawRequest, fetchOptions, this.z4g_1.j4h_1, get_job(this.b4h_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            var rawResponse = suspendResult;
            var status = new HttpStatusCode(rawResponse.status, rawResponse.statusText);
            var headers = mapToKtor(rawResponse.headers, this.a4h_1.e3i_1, this.a4h_1.i3i_1);
            var version = HttpProtocolVersion$Companion$getInstance().p2o_1;
            var body = readBody(CoroutineScope_0(this.b4h_1), rawResponse);
            var tmp2_safe_receiver = this.a4h_1.i3i_1.q28(get_ResponseAdapterAttributeKey());
            var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.h49(this.a4h_1, status, headers, body, this.a4h_1.g3i_1, this.b4h_1);
            var responseBody = tmp3_elvis_lhs == null ? body : tmp3_elvis_lhs;
            return new HttpResponseData(status, this.c4h_1, headers, version, responseBody, this.b4h_1);
          case 5:
            return suspendResult;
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
  function JsClientEngine$$createWebSocketCOROUTINE$(_this__u8e3s4, urlString_capturingHack, headers, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v4f_1 = _this__u8e3s4;
    this.w4f_1 = urlString_capturingHack;
    this.x4f_1 = headers;
  }
  protoOf(JsClientEngine$$createWebSocketCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            var tmp0 = this.x4f_1.d2b();
            var destination = ArrayList$ArrayList_init_$Create$();
            var _iterator__ex2g4s = tmp0.t();
            while (_iterator__ex2g4s.u()) {
              var element = _iterator__ex2g4s.v();
              if (equals_0(element, 'Sec-WebSocket-Protocol', true)) {
                destination.c1(element);
              }
            }

            var protocolHeaderNames = destination;
            var destination_0 = ArrayList$ArrayList_init_$Create$();
            var _iterator__ex2g4s_0 = protocolHeaderNames.t();
            while (_iterator__ex2g4s_0.u()) {
              var element_0 = _iterator__ex2g4s_0.v();
              var tmp0_safe_receiver = this.x4f_1.c2b(element_0);
              if (tmp0_safe_receiver == null)
                null;
              else {
                destination_0.c1(tmp0_safe_receiver);
              }
            }

            var this_0 = flatten(destination_0);
            this.z4f_1 = copyToArray(this_0);
            if (PlatformUtils$getInstance().o2a_1) {
              this.y4f_1 = new WebSocket(this.w4f_1, this.z4f_1);
              this.q8_1 = 2;
              continue $sm;
            } else {
              var ws_import = import('ws');
              this.q8_1 = 1;
              suspendResult = await_0(ws_import, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            var ws_capturingHack = suspendResult.default;
            var headers_capturingHack = new JsClientEngine$createWebSocket$headers_capturingHack$1();
            this.x4f_1.i2b(JsClientEngine$JsClientEngine$createWebSocket$lambda(headers_capturingHack));
            this.y4f_1 = new ws_capturingHack(this.w4f_1, this.z4f_1, {headers: headers_capturingHack});
            this.q8_1 = 2;
            continue $sm;
          case 2:
            return this.y4f_1;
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
  function JsClientEngine$$executeWebSocketRequestCOROUTINE$(_this__u8e3s4, request, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.i4g_1 = _this__u8e3s4;
    this.j4g_1 = request;
    this.k4g_1 = callContext;
  }
  protoOf(JsClientEngine$$executeWebSocketRequestCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            this.m4g_1 = GMTDate();
            this.p4g_1 = this.j4g_1.d3i_1.toString();
            this.q4g_1 = this.j4g_1.i3i_1.p28(get_WEBSOCKETS_KEY());
            this.q8_1 = 1;
            suspendResult = JsClientEngine$createWebSocket(this.i4g_1, this.p4g_1, this.j4g_1.f3i_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.n4g_1 = suspendResult;
            this.l4g_1 = new JsWebSocketSession(this.k4g_1, this.n4g_1, this.q4g_1.o48_1);
            this.r8_1 = 3;
            this.q8_1 = 2;
            suspendResult = awaitConnection(this.n4g_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.o4g_1 = suspendResult;
            this.r8_1 = 5;
            this.q8_1 = 4;
            continue $sm;
          case 3:
            this.r8_1 = 5;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              cancel_3(this.k4g_1, CancellationException_0('Failed to connect to ' + this.p4g_1, cause));
              throw cause;
            } else {
              throw this.t8_1;
            }

          case 4:
            this.r8_1 = 5;
            var this_0 = this.n4g_1.protocol;
            var tmp_0;
            if (charSequenceLength(this_0) > 0) {
              tmp_0 = this_0;
            } else {
              tmp_0 = null;
            }

            var protocol = tmp_0;
            var headers = !(protocol == null) ? headersOf('Sec-WebSocket-Protocol', protocol) : Headers$Companion$getInstance().v2n_1;
            return new HttpResponseData(HttpStatusCode$Companion$getInstance().x2o_1, this.m4g_1, headers, HttpProtocolVersion$Companion$getInstance().p2o_1, this.l4g_1, this.k4g_1);
          case 5:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 5) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  function JsClientEngine(config) {
    HttpClientEngineBase.call(this, 'ktor-js');
    this.j4h_1 = config;
    this.k4h_1 = setOf_0([HttpTimeoutCapability$instance, WebSocketCapability$instance, SSECapability$instance]);
    // Inline function 'kotlin.check' call
    if (!(this.j4h_1.q3j_1 == null)) {
      var message = 'Proxy unsupported in Js engine.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
  }
  protoOf(JsClientEngine).j3d = function () {
    return this.j4h_1;
  };
  protoOf(JsClientEngine).k3i = function () {
    return this.k4h_1;
  };
  protoOf(JsClientEngine).m3j = function (data, $completion) {
    return (new JsClientEngine$$executeCOROUTINE$(this, data, $completion)).y8();
  };
  function mapToKtor(_this__u8e3s4, method, attributes) {
    return buildHeaders(mapToKtor$lambda(_this__u8e3s4, method, attributes));
  }
  function awaitConnection(_this__u8e3s4, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.b1f();
    $l$block: {
      if (cancellable.j1b()) {
        break $l$block;
      }
      // Inline function 'io.ktor.client.utils.addEventListener' call
      var events = ['error'];
      var events_0 = listOf(arrayConcat([['open'], events]));
      var callback = {_v: null};
      var tmp = awaitConnection$lambda(events_0, _this__u8e3s4, callback);
      var disposable = new sam$kotlinx_coroutines_DisposableHandle$0(tmp);
      callback._v = awaitConnection$lambda_0(true, disposable, cancellable, _this__u8e3s4);
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = events_0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var tmp_0;
        if (callback._v == null) {
          throwUninitializedPropertyAccessException('callback');
        } else {
          tmp_0 = callback._v;
        }
        _this__u8e3s4.addEventListener(element, tmp_0);
      }
      var disposable_0 = disposable;
      cancellable.n1d(awaitConnection$lambda_1(disposable_0, _this__u8e3s4));
    }
    return cancellable.j1f();
  }
  function sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.l4h_1 = function_0;
  }
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).y1d = function () {
    return this.l4h_1();
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).l3 = function () {
    return this.l4h_1;
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.l3(), other.l3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.l3());
  };
  function mapToKtor$lambda$lambda($this_buildHeaders) {
    return function (value, key) {
      $this_buildHeaders.g2b(key, value);
      return Unit$instance;
    };
  }
  function mapToKtor$lambda($this_mapToKtor, $method, $attributes) {
    return function ($this$buildHeaders) {
      // Inline function 'kotlin.js.asDynamic' call
      $this_mapToKtor.forEach(mapToKtor$lambda$lambda($this$buildHeaders));
      dropCompressionHeaders($this$buildHeaders, $method, $attributes, PlatformUtils$getInstance().o2a_1);
      return Unit$instance;
    };
  }
  function awaitConnection$lambda($events, $this, $callback) {
    return function () {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = $events.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var tmp;
        if ($callback._v == null) {
          throwUninitializedPropertyAccessException('callback');
        } else {
          tmp = $callback._v;
        }
        $this.removeEventListener(element, tmp);
      }
      return Unit$instance;
    };
  }
  function awaitConnection$lambda_0($once, $disposable, $continuation, $this_awaitConnection) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      if ($once) {
        $disposable.y1d();
      }
      var tmp0_subject = event.type;
      if (tmp0_subject === 'open') {
        var tmp0 = $continuation;
        // Inline function 'kotlin.coroutines.resume' call
        // Inline function 'kotlin.Result$Companion.success' call
        var value = $this_awaitConnection;
        var tmp$ret$5 = Result$__init__impl__6qmjmw(value);
        tmp0.b9(tmp$ret$5);
      } else if (tmp0_subject === 'error') {
        var tmp0_0 = $continuation;
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = WebSocketException$WebSocketException_init_$Create$(asString(event));
        var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(exception));
        tmp0_0.b9(tmp$ret$7);
      }
      return Unit$instance;
    };
  }
  function awaitConnection$lambda_1($disposable, $this_awaitConnection) {
    return function (cause) {
      $disposable.y1d();
      if (!(cause == null)) {
        $this_awaitConnection.close();
      }
      return Unit$instance;
    };
  }
  function asByteArray(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    return new Int8Array(_this__u8e3s4.buffer, _this__u8e3s4.byteOffset, _this__u8e3s4.length);
  }
  function readBodyBrowser(_this__u8e3s4, response) {
    var tmp0_elvis_lhs = response.body;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return ByteReadChannel$Companion$getInstance().t1z_1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var stream = tmp;
    return channelFromStream(_this__u8e3s4, stream);
  }
  function channelFromStream(_this__u8e3s4, stream) {
    return writer(_this__u8e3s4, VOID, VOID, channelFromStream$slambda_0(stream, null)).p1z_1;
  }
  function readChunk(_this__u8e3s4, $completion) {
    var safe = SafeContinuation$SafeContinuation_init_$Create$(intercepted($completion));
    _this__u8e3s4.read().then(readChunk$lambda(safe)).catch(readChunk$lambda_0(safe));
    return safe.i9();
  }
  function channelFromStream$slambda$channelFromStream$slambda$lambda(it) {
    return Unit$instance;
  }
  function channelFromStream$slambda($stream, resultContinuation) {
    this.u4h_1 = $stream;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(channelFromStream$slambda).p30 = function ($this$writer, $completion) {
    return this.q30($this$writer, $completion).y8();
  };
  protoOf(channelFromStream$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p30(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(channelFromStream$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 9;
            this.x4h_1 = this.u4h_1.getReader();
            this.r8_1 = 7;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.q8_1 = 6;
              continue $sm;
            }

            this.q8_1 = 2;
            suspendResult = readChunk(this.x4h_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var tmp0_elvis_lhs = suspendResult;
            if (tmp0_elvis_lhs == null) {
              this.q8_1 = 6;
              continue $sm;
            } else {
              this.y4h_1 = tmp0_elvis_lhs;
              this.q8_1 = 3;
              continue $sm;
            }

          case 3:
            var chunk = this.y4h_1;
            this.q8_1 = 4;
            suspendResult = writeFully_0(this.v4h_1.k25_1, asByteArray(chunk), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.q8_1 = 5;
            suspendResult = this.v4h_1.k25_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.q8_1 = 1;
            continue $sm;
          case 6:
            this.r8_1 = 9;
            this.q8_1 = 10;
            continue $sm;
          case 7:
            this.r8_1 = 9;
            if (this.t8_1 instanceof Error) {
              this.w4h_1 = this.t8_1;
              this.q8_1 = 8;
              var tmp_0 = this.x4h_1.cancel(this.w4h_1);
              suspendResult = await_0(tmp_0.catch(channelFromStream$slambda$channelFromStream$slambda$lambda), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 8:
            throw this.w4h_1;
          case 9:
            throw this.t8_1;
          case 10:
            this.r8_1 = 9;
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 9) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(channelFromStream$slambda).q30 = function ($this$writer, completion) {
    var i = new channelFromStream$slambda(this.u4h_1, completion);
    i.v4h_1 = $this$writer;
    return i;
  };
  function channelFromStream$slambda_0($stream, resultContinuation) {
    var i = new channelFromStream$slambda($stream, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.p30($this$writer, $completion);
    }, 1);
  }
  function readChunk$lambda($continuation) {
    return function (it) {
      var chunk = it.value;
      var result = it.done ? null : chunk;
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(result);
      this_0.b9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function readChunk$lambda_0($continuation) {
    return function (cause) {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.failure' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(cause));
      this_0.b9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function commonFetch(input, init, requestConfig, config, callJob, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.b1f();
    var controller = AbortController_0();
    init.signal = controller.signal;
    config.i4f_1(init);
    requestConfig(init);
    callJob.r1b(true, VOID, commonFetch$lambda(controller));
    var tmp;
    if (PlatformUtils$getInstance().o2a_1) {
      tmp = config.j4f_1(input, init);
    } else {
      var options = Object.assign(Object.create(null), init, config.k4f_1);
      tmp = config.j4f_1(input, options);
    }
    var promise = tmp;
    var tmp_0 = commonFetch$lambda_0(cancellable);
    promise.then(tmp_0, commonFetch$lambda_1(cancellable));
    return cancellable.j1f();
  }
  function readBody(_this__u8e3s4, response) {
    return readBodyBrowser(_this__u8e3s4, response);
  }
  function AbortController_0() {
    return new AbortController();
  }
  function commonFetch$lambda($controller) {
    return function (it) {
      $controller.abort();
      return Unit$instance;
    };
  }
  function commonFetch$lambda_0($continuation) {
    return function (it) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(it);
      this_0.b9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function commonFetch$lambda_1($continuation) {
    return function (it) {
      var tmp0 = $continuation;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = Error$Error_init_$Create$('Fail to fetch', it);
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.b9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function JsClientEngineConfig$fetch$ref() {
    return constructCallableReference(function (p0, p1) {
      return fetch(p0, p1);
    }, 2, 0, 28, 'fetch');
  }
  function JsWebSocketSession$isReservedStatusCode($this, $receiver) {
    // Inline function 'kotlin.let' call
    var resolved = CloseReason$Codes$Companion$getInstance().f32($receiver);
    return resolved == null || equals(resolved, CloseReason$Codes$CLOSED_ABNORMALLY$getInstance());
  }
  function JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.z4h_1 = function_0;
  }
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).y1d = function () {
    return this.z4h_1();
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).l3 = function () {
    return this.z4h_1;
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.l3(), other.l3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.l3());
  };
  function JsWebSocketSession$JsWebSocketSession$lambda(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var data = event.data;
      var tmp;
      if (data instanceof ArrayBuffer) {
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$3 = new Int8Array(data);
        tmp = Frame$Binary$Binary_init_$Create$(true, tmp$ret$3);
      } else {
        if (!(data == null) && typeof data === 'string') {
          tmp = Frame$Text$Text_init_$Create$(data);
        } else {
          var error = IllegalStateException$IllegalStateException_init_$Create$('Unknown frame type: ' + event.type);
          this$0.c4i_1.e1h(error);
          throw error;
        }
      }
      var frame = tmp;
      this$0.d4i_1.m1r(frame);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_0($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_1(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var cause = WebSocketException$WebSocketException_init_$Create$(asString(event));
      this$0.c4i_1.e1h(cause);
      this$0.d4i_1.q1r(cause);
      this$0.e4i_1.u1r();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_2($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_3(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var reason = new CloseReason(event.code, event.reason);
      this$0.c4i_1.d1h(reason);
      this$0.d4i_1.m1r(Frame$Close$Close_init_$Create$(reason));
      this$0.d4i_1.s1r();
      this$0.e4i_1.u1r();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_4($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda$lambda($cause, this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      if ($cause == null) {
        this$0.b4i_1.close();
      } else {
        this$0.b4i_1.close(CloseReason$Codes$NORMAL$getInstance().c32_1, 'Client failed');
      }
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda$lambda_0($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_5(this$0, $onMessage, $onError) {
    return function (cause) {
      var tmp0 = this$0;
      $l$block: {
        // Inline function 'io.ktor.client.plugins.websocket.JsWebSocketSession.runWhenOpen' call
        if (tmp0.b4i_1.readyState === WebSocket.OPEN) {
          if (cause == null) {
            this$0.b4i_1.close();
          } else {
            this$0.b4i_1.close(CloseReason$Codes$NORMAL$getInstance().c32_1, 'Client failed');
          }
          break $l$block;
        }
        // Inline function 'io.ktor.client.utils.addEventListener' call
        var this_0 = tmp0.b4i_1;
        var callback = JsWebSocketSession$JsWebSocketSession$lambda$lambda(cause, this$0);
        // Inline function 'org.w3c.dom.AddEventListenerOptions' call
        var o = {};
        o['passive'] = false;
        o['once'] = true;
        o['capture'] = false;
        var options = ensureNotNull(o);
        this_0.addEventListener('open', callback, options);
        var tmp = JsWebSocketSession$JsWebSocketSession$lambda$lambda_0(this_0, 'open', callback);
        new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp);
      }
      $onMessage.y1d();
      $onError.y1d();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$slambda(this$0, resultContinuation) {
    this.q4i_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 10;
            this.v4i_1 = this.q4i_1.e4i_1;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.t4i_1 = this.v4i_1;
            this.s4i_1 = null;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            this.q8_1 = 3;
            continue $sm;
          case 3:
            this.r8_1 = 9;
            this.r8_1 = 8;
            this.u4i_1 = this.t4i_1.t();
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.q8_1 = 5;
            suspendResult = this.u4i_1.o1p(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (!suspendResult) {
              this.q8_1 = 6;
              continue $sm;
            }

            var e = this.u4i_1.v();
            switch (e.o32_1.a1_1) {
              case 0:
                var text = e.p32_1;
                this.q4i_1.b4i_1.send(decodeToString(text, 0, 0 + text.length | 0));
                break;
              case 1:
                var tmp_0 = e.p32_1;
                var source = tmp_0 instanceof Int8Array ? tmp_0 : THROW_CCE();
                var frameData = source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength | 0);
                this.q4i_1.b4i_1.send(frameData);
                break;
              case 2:
                var builder = new Buffer();
                writeFully(builder, e.p32_1);
                var data = builder;
                var code = data.p17();
                var reason = readText(data);
                this.q4i_1.c4i_1.d1h(new CloseReason(code, reason));
                if (JsWebSocketSession$isReservedStatusCode(this.q4i_1, code)) {
                  this.q4i_1.b4i_1.close();
                } else {
                  this.q4i_1.b4i_1.close(code, reason);
                }

                break;
              case 3:
              case 4:
                break;
              default:
                noWhenBranchMatchedException();
                break;
            }

            this.q8_1 = 4;
            continue $sm;
          case 6:
            this.r8_1 = 10;
            this.q8_1 = 7;
            continue $sm;
          case 7:
            this.r8_1 = 10;
            cancelConsumed(this.t4i_1, this.s4i_1);
            this.q8_1 = 12;
            continue $sm;
          case 8:
            this.r8_1 = 9;
            if (this.t8_1 instanceof Error) {
              var e_0 = this.t8_1;
              this.s4i_1 = e_0;
              throw e_0;
            } else {
              throw this.t8_1;
            }

          case 9:
            this.r8_1 = 10;
            var t = this.t8_1;
            cancelConsumed(this.t4i_1, this.s4i_1);
            throw t;
          case 10:
            throw this.t8_1;
          case 11:
            this.r8_1 = 10;
            cancelConsumed(this.t4i_1, this.s4i_1);
            if (false) {
              this.q8_1 = 1;
              continue $sm;
            }

            this.q8_1 = 12;
            continue $sm;
          case 12:
            return Unit$instance;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.r8_1 === 10) {
          throw e_1;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).p26 = function ($this$launch, completion) {
    var i = new JsWebSocketSession$JsWebSocketSession$slambda(this.q4i_1, completion);
    i.r4i_1 = $this$launch;
    return i;
  };
  function JsWebSocketSession$JsWebSocketSession$slambda_0(this$0, resultContinuation) {
    var i = new JsWebSocketSession$JsWebSocketSession$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function JsWebSocketSession(coroutineContext, websocket, channelsConfig) {
    this.a4i_1 = coroutineContext;
    this.b4i_1 = websocket;
    this.c4i_1 = CompletableDeferred();
    this.d4i_1 = from(Channel$Factory$getInstance(), channelsConfig.b33_1);
    this.e4i_1 = from(Channel$Factory$getInstance(), channelsConfig.c33_1);
    this.f4i_1 = this.d4i_1;
    this.g4i_1 = this.e4i_1;
    this.h4i_1 = this.c4i_1;
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_0 = this.b4i_1;
    var callback = JsWebSocketSession$JsWebSocketSession$lambda(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o = {};
    o['passive'] = false;
    o['once'] = false;
    o['capture'] = false;
    var options = ensureNotNull(o);
    this_0.addEventListener('message', callback, options);
    var tmp = JsWebSocketSession$JsWebSocketSession$lambda_0(this_0, 'message', callback);
    var onMessage = new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp);
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_1 = this.b4i_1;
    var callback_0 = JsWebSocketSession$JsWebSocketSession$lambda_1(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o_0 = {};
    o_0['passive'] = false;
    o_0['once'] = false;
    o_0['capture'] = false;
    var options_0 = ensureNotNull(o_0);
    this_1.addEventListener('error', callback_0, options_0);
    var tmp_0 = JsWebSocketSession$JsWebSocketSession$lambda_2(this_1, 'error', callback_0);
    var onError = new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_2 = this.b4i_1;
    var callback_1 = JsWebSocketSession$JsWebSocketSession$lambda_3(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o_1 = {};
    o_1['passive'] = false;
    o_1['once'] = true;
    o_1['capture'] = false;
    var options_1 = ensureNotNull(o_1);
    this_2.addEventListener('close', callback_1, options_1);
    var tmp_1 = JsWebSocketSession$JsWebSocketSession$lambda_4(this_2, 'close', callback_1);
    new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp_1);
    var tmp0_safe_receiver = this.a4i_1.d9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.p1b(JsWebSocketSession$JsWebSocketSession$lambda_5(this, onMessage, onError));
    }
    // Inline function 'org.w3c.dom.ARRAYBUFFER' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$9 = 'arraybuffer';
    this.b4i_1.binaryType = tmp$ret$9;
    launch(this, VOID, VOID, JsWebSocketSession$JsWebSocketSession$slambda_0(this, null));
    // Inline function 'kotlin.require' call
    if (!!channelsConfig.b33_1.w39()) {
      var message = 'Suspendable channels are not supported in JS.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(JsWebSocketSession).n1a = function () {
    return this.a4i_1;
  };
  protoOf(JsWebSocketSession).x32 = function () {
    return this.f4i_1;
  };
  protoOf(JsWebSocketSession).y32 = function () {
    return this.g4i_1;
  };
  protoOf(JsWebSocketSession).v32 = function (_) {
    throw WebSocketException$WebSocketException_init_$Create$('Max frame size switch is not supported in Js engine.');
  };
  protoOf(JsWebSocketSession).w32 = function () {
    return new Long(-1, 2147483647);
  };
  protoOf(JsWebSocketSession).u32 = function (negotiatedExtensions) {
    // Inline function 'kotlin.require' call
    if (!negotiatedExtensions.r()) {
      var message = 'Extensions are not supported.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  };
  protoOf(JsWebSocketSession).m1x = function ($completion) {
    return Unit$instance;
  };
  function ktor_toRaw(_this__u8e3s4, clientConfig, callContext, $completion) {
    return (new $toRawCOROUTINE$(_this__u8e3s4, clientConfig, callContext, $completion)).y8();
  }
  function asString(_this__u8e3s4) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = ['message', 'target', 'type', 'isTrusted'];
    return JSON.stringify(_this__u8e3s4, tmp$ret$0);
  }
  function getBodyBytes(content, callContext, $completion) {
    return (new $getBodyBytesCOROUTINE$(content, callContext, $completion)).y8();
  }
  function buildObject(block) {
    // Inline function 'kotlin.apply' call
    var this_0 = {};
    block(this_0);
    return this_0;
  }
  function toRaw$lambda($skipContentLengthHeader, $jsHeaders) {
    return function (key, value) {
      if ($skipContentLengthHeader && key === 'Content-Length') {
        return Unit$instance;
      }
      $jsHeaders[key] = value;
      return Unit$instance;
    };
  }
  function toRaw$lambda_0($this_toRaw, $jsHeaders, $clientConfig, $bodyBytes) {
    return function ($this$buildObject) {
      $this$buildObject.method = $this_toRaw.e3i_1.m2o_1;
      $this$buildObject.headers = $jsHeaders;
      var tmp;
      if ($clientConfig.u3d_1) {
        // Inline function 'org.w3c.fetch.FOLLOW' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        tmp = 'follow';
      } else {
        // Inline function 'org.w3c.fetch.MANUAL' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        tmp = 'manual';
      }
      $this$buildObject.redirect = tmp;
      var tmp0_safe_receiver = $bodyBytes;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        $this$buildObject.body = new Uint8Array(toTypedArray(tmp0_safe_receiver));
      }
      return Unit$instance;
    };
  }
  function getBodyBytes$slambda($content, resultContinuation) {
    this.b4k_1 = $content;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(getBodyBytes$slambda).p30 = function ($this$writer, $completion) {
    return this.q30($this$writer, $completion).y8();
  };
  protoOf(getBodyBytes$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p30(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(getBodyBytes$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = this.b4k_1.o2v(this.c4k_1.k25_1, this);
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
  protoOf(getBodyBytes$slambda).q30 = function ($this$writer, completion) {
    var i = new getBodyBytes$slambda(this.b4k_1, completion);
    i.c4k_1 = $this$writer;
    return i;
  };
  function getBodyBytes$slambda_0($content, resultContinuation) {
    var i = new getBodyBytes$slambda($content, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.p30($this$writer, $completion);
    }, 1);
  }
  function $toRawCOROUTINE$(_this__u8e3s4, clientConfig, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.e4j_1 = _this__u8e3s4;
    this.f4j_1 = clientConfig;
    this.g4j_1 = callContext;
  }
  protoOf($toRawCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.h4j_1 = {};
            var this_0 = this.e4j_1;
            var skipContentLengthHeader = !get_supportsRequestBody(this_0.e3i_1) && isEmpty(this_0.g3i_1);
            mergeHeaders(this_0.f3i_1, this_0.g3i_1, toRaw$lambda(skipContentLengthHeader, this.h4j_1));
            this.q8_1 = 1;
            suspendResult = getBodyBytes(this.e4j_1.g3i_1, this.g4j_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var bodyBytes = suspendResult;
            return buildObject(toRaw$lambda_0(this.e4j_1, this.h4j_1, this.f4j_1, bodyBytes));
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
  function $getBodyBytesCOROUTINE$(content, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.q4j_1 = content;
    this.r4j_1 = callContext;
  }
  protoOf($getBodyBytesCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            var tmp0_subject = this.q4j_1;
            if (tmp0_subject instanceof OutgoingContent$ByteArrayContent) {
              this.s4j_1 = this.q4j_1.o2t();
              this.q8_1 = 5;
              continue $sm;
            } else {
              if (tmp0_subject instanceof OutgoingContent$ReadChannelContent) {
                this.q8_1 = 3;
                suspendResult = readBuffer(this.q4j_1.m2v(), this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp0_subject instanceof OutgoingContent$WriteChannelContent) {
                  this.q8_1 = 2;
                  suspendResult = readBuffer(writer(GlobalScope$instance, this.r4j_1, VOID, getBodyBytes$slambda_0(this.q4j_1, null)).p1z_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject instanceof OutgoingContent$ContentWrapper) {
                    this.q8_1 = 1;
                    suspendResult = getBodyBytes(this.q4j_1.s2v(), this.r4j_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp0_subject instanceof OutgoingContent$NoContent) {
                      this.s4j_1 = null;
                      this.q8_1 = 5;
                      continue $sm;
                    } else {
                      if (tmp0_subject instanceof OutgoingContent$ProtocolUpgrade) {
                        throw new UnsupportedContentTypeException(this.q4j_1);
                      } else {
                        noWhenBranchMatchedException();
                      }
                    }
                  }
                }
              }
            }

            break;
          case 1:
            this.s4j_1 = suspendResult;
            this.q8_1 = 5;
            continue $sm;
          case 2:
            var ARGUMENT = suspendResult;
            this.s4j_1 = readByteArray(ARGUMENT);
            this.q8_1 = 5;
            continue $sm;
          case 3:
            var ARGUMENT_0 = suspendResult;
            this.s4j_1 = readByteArray(ARGUMENT_0);
            this.q8_1 = 5;
            continue $sm;
          case 4:
            throw this.t8_1;
          case 5:
            return this.s4j_1;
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
  var engines$instance;
  function engines$getInstance() {
    if (engines$instance == null)
      new engines();
    return engines$instance;
  }
  function engines$Node(entry, next) {
    this.d4k_1 = entry;
    this.e4k_1 = next;
  }
  function engines$iterator$1() {
    this.f4k_1 = engines$getInstance().l4f_1.kotlinx$atomicfu$value;
  }
  protoOf(engines$iterator$1).v = function () {
    var result = ensureNotNull(this.f4k_1);
    this.f4k_1 = result.e4k_1;
    return result.d4k_1.g4k_1;
  };
  protoOf(engines$iterator$1).u = function () {
    return !(null == this.f4k_1);
  };
  function engines() {
    engines$instance = this;
    this.l4f_1 = atomic$ref$1(null);
  }
  protoOf(engines).m4f = function (item) {
    this.i4k(item, 1.0);
  };
  protoOf(engines).i4k = function (item, priority) {
    $l$loop: while (true) {
      var current = this.l4f_1.kotlinx$atomicfu$value;
      var new_0 = new engines$Node(new EngineEntry(item, priority), current);
      if (this.l4f_1.atomicfu$compareAndSet(current, new_0))
        break $l$loop;
    }
  };
  protoOf(engines).t = function () {
    return new engines$iterator$1();
  };
  function EngineEntry(factory, priority) {
    priority = priority === VOID ? 1.0 : priority;
    this.g4k_1 = factory;
    this.h4k_1 = priority;
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(this.h4k_1)) {
      var message = 'Priority cannot be NaN';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  function ProxyConfig$ProxyConfig_init_$Init$($this) {
    // Inline function 'kotlin.error' call
    var message = 'ProxyConfig should accept a url';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function ProxyConfig$ProxyConfig_init_$Create$() {
    return ProxyConfig$ProxyConfig_init_$Init$(objectCreate(protoOf(ProxyConfig)));
  }
  function ProxyConfig(url) {
    this.j4k_1 = url;
  }
  protoOf(ProxyConfig).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlin.apply' call
    var this_1 = this.j4k_1;
    this_0.q(this_1.f2s_1.q2r_1);
    this_0.q('://');
    if (!(this_1.x2r_1 == null)) {
      this_0.q(encodeURLParameter(ensureNotNull(this_1.x2r_1)));
      if (!(this_1.y2r_1 == null)) {
        this_0.s(Char$__init__impl__fq95zl(58));
        this_0.q(encodeURLParameter(ensureNotNull(this_1.y2r_1)));
      }
      this_0.s(Char$__init__impl__fq95zl(64));
    }
    this_0.q(get_hostWithPort(this_1));
    return this_0.toString();
  };
  var ProxyBuilder$instance;
  function ProxyBuilder() {
  }
  protoOf(ProxyBuilder).k4k = function (url) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!equals_0(url.f2s_1.q2r_1, URLProtocol$Companion$getInstance().q2s_1.q2r_1, true)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return new ProxyConfig(url);
  };
  function ConnectTimeoutException() {
  }
  function SocketTimeoutException() {
  }
  function InterruptedIOException() {
  }
  function platformRequestDefaultTransform(contentType, context, body) {
    return null;
  }
  function platformResponseDefaultTransformers(_this__u8e3s4) {
  }
  var useEngineDispatcher;
  function unwrapCancellationException(_this__u8e3s4) {
    var exception = _this__u8e3s4;
    while (!!(exception instanceof CancellationException)) {
      if (equals(exception, exception.cause)) {
        return _this__u8e3s4;
      }
      exception = exception.cause;
    }
    var tmp0_elvis_lhs = exception;
    return tmp0_elvis_lhs == null ? _this__u8e3s4 : tmp0_elvis_lhs;
  }
  function get_FACTORY() {
    _init_properties_HttpClient_web_kt__pyfqvb();
    return FACTORY;
  }
  var FACTORY;
  function HttpClient_1(block) {
    var tmp;
    if (block === VOID) {
      tmp = HttpClient$lambda_0;
    } else {
      tmp = block;
    }
    block = tmp;
    _init_properties_HttpClient_web_kt__pyfqvb();
    return HttpClient_0(get_FACTORY(), block);
  }
  function HttpClient$lambda_0(_this__u8e3s4) {
    _init_properties_HttpClient_web_kt__pyfqvb();
    return Unit$instance;
  }
  var properties_initialized_HttpClient_web_kt_zbb0cl;
  function _init_properties_HttpClient_web_kt__pyfqvb() {
    var state = properties_initialized_HttpClient_web_kt_zbb0cl;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClient_web_kt_zbb0cl = 0;
    try {
      var tmp0 = engines$getInstance();
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (!equals(element, Js$instance)) {
            tmp$ret$0 = element;
            break $l$block;
          }
        }
        tmp$ret$0 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$0;
      FACTORY = tmp0_elvis_lhs == null ? Js$instance : tmp0_elvis_lhs;
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpClient_web_kt_zbb0cl = 2;
      staticInitializationFailure(reason);
    }
  }
  function checkContentLength(contentLength, bodySize, method) {
  }
  //region block: post-declaration
  defineProp(protoOf(DoubleReceiveException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(NoTransformationFoundException), 'message', function () {
    return this.e();
  });
  protoOf(HttpClientEngineBase).k3i = get_supportedCapabilities;
  protoOf(HttpClientEngineBase).k3d = install;
  defineProp(protoOf(ClientEngineClosedException), 'cause', function () {
    return this.f();
  });
  protoOf(KtorCallContextElement).d9 = get;
  protoOf(KtorCallContextElement).kh = fold;
  protoOf(KtorCallContextElement).jh = minusKey;
  protoOf(KtorCallContextElement).lh = plus;
  defineProp(protoOf(RedirectResponseException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(ClientRequestException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(ServerResponseException), 'message', function () {
    return this.e();
  });
  protoOf(HttpRequest$1).n1a = get_coroutineContext;
  protoOf(JsWebSocketSession).z32 = send;
  //endregion
  //region block: init
  DelegatedCall$static_init_state = 1;
  HttpClientCall$static_init_state = 1;
  SavedHttpCall$static_init_state = 1;
  properties_initialized_HttpClientEngine_kt_5uiebb = 1;
  properties_initialized_HttpClientEngineCapability_kt_qarzcf = 1;
  KtorCallContextElement$Companion$instance = new KtorCallContextElement$Companion();
  KtorCallContextElement$static_init_state = 1;
  properties_initialized_Utils_kt_xvi83j = 1;
  AfterRenderHook$instance = new AfterRenderHook();
  AfterReceiveHook$instance = new AfterReceiveHook();
  properties_initialized_BodyProgress_kt_pmfrhr = 1;
  properties_initialized_DefaultRequest_kt_au5efk = 1;
  properties_initialized_DefaultResponseValidation_kt_akvzqt = 1;
  properties_initialized_DefaultTransform_kt_ossax9 = 1;
  RequestError$instance = new RequestError();
  ReceiveError$instance = new ReceiveError();
  properties_initialized_HttpCallValidator_kt_xrx49w = 1;
  properties_initialized_HttpClientPlugin_kt_p98320 = 1;
  RenderRequestHook$instance = new RenderRequestHook();
  properties_initialized_HttpPlainText_kt_2nx4ox = 1;
  properties_initialized_HttpRedirect_kt_klj746 = 1;
  SetupRequestContext$instance = new SetupRequestContext();
  properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 1;
  properties_initialized_HttpRequestRetry_kt_jcpv6l = 1;
  HttpSend$static_init_state = 1;
  HttpTimeoutConfig$static_init_state = 1;
  HttpTimeoutCapability$instance = new HttpTimeoutCapability();
  properties_initialized_HttpTimeout_kt_9oyjbd = 1;
  properties_initialized_SaveBody_kt_hzvee7 = 1;
  properties_initialized_UserAgent_kt_pu3g16 = 1;
  SetupRequest$instance = new SetupRequest();
  Send$instance = new Send();
  RequestHook$instance = new RequestHook();
  TransformResponseBodyHook$instance = new TransformResponseBodyHook();
  properties_initialized_HttpCache_kt_wph2h6 = 1;
  properties_initialized_HttpCacheStorage_kt_bvj7s3 = 1;
  properties_initialized_HttpCookies_kt_8twc09 = 1;
  properties_initialized_ResponseObserver_kt_f8skbd = 1;
  SSECapability$instance = new SSECapability();
  properties_initialized_SSE_kt_scp42z = 1;
  properties_initialized_SSEBufferPolicy_kt_up6r5l = 1;
  properties_initialized_builders_kt_nukecm = 1;
  WebSockets$static_init_state = 1;
  WebSocketExtensionsCapability$instance = new WebSocketExtensionsCapability();
  WebSocketCapability$instance = new WebSocketCapability();
  properties_initialized_WebSockets_kt_2t2hw2 = 1;
  HttpRequestBuilder$Companion$instance = new HttpRequestBuilder$Companion();
  properties_initialized_HttpRequest_kt_zh09pz = 1;
  HttpRequestPipeline$static_init_state = 1;
  HttpSendPipeline$static_init_state = 1;
  properties_initialized_RequestBody_kt_agyv1b = 1;
  properties_initialized_FormDataContent_kt_w3e0rf = 1;
  HttpResponsePipeline$static_init_state = 1;
  HttpReceivePipeline$static_init_state = 1;
  properties_initialized_ClientEvents_kt_rdee4m = 1;
  properties_initialized_HeadersUtils_kt_8c3zal = 1;
  FetchOptions$static_init_state = 1;
  Js$instance = new Js();
  ProxyBuilder$instance = new ProxyBuilder();
  useEngineDispatcher = true;
  properties_initialized_HttpClient_web_kt_zbb0cl = 1;
  //endregion
  //region block: eager init
  initHook = initHook$init$();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var io = _.io || (_.io = {});
    var ktor = io.ktor || (io.ktor = {});
    var client = ktor.client || (ktor.client = {});
    var engine = client.engine || (client.engine = {});
    var js = engine.js || (engine.js = {});
    defineProp(js, 'initHook', get_initHook, VOID, true);
  }
  $jsExportAll$(_);
  _.$jsExportAll$ = $jsExportAll$;
  _.$_$ = _.$_$ || {};
  _.$_$.a = ProxyBuilder$instance;
  _.$_$.b = timeout;
  _.$_$.c = FormBuilder;
  _.$_$.d = FormDataContent;
  _.$_$.e = MultiPartFormDataContent;
  _.$_$.f = formData;
  _.$_$.g = HttpRequestBuilder;
  _.$_$.h = headers;
  _.$_$.i = url;
  _.$_$.j = HttpStatement;
  _.$_$.k = HttpClient_1;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-client-core.js.map
