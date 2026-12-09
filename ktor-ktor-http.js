(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './ktor-ktor-io.js', './ktor-ktor-utils.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-io.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-http'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-http'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'ktor-ktor-http'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'ktor-ktor-http'.");
    }
    globalThis['ktor-ktor-http'] = factory(typeof globalThis['ktor-ktor-http'] === 'undefined' ? {} : globalThis['ktor-ktor-http'], globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-io'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_io_ktor_ktor_io, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var shiftRightUnsigned = kotlin_kotlin.$_$.w9;
  var Long = kotlin_kotlin.$_$.lf;
  var bitwiseAnd = kotlin_kotlin.$_$.g9;
  var equalsLong = kotlin_kotlin.$_$.n9;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.m;
  var toString = kotlin_kotlin.$_$.n;
  var toString_0 = kotlin_kotlin.$_$.wb;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var shiftLeft = kotlin_kotlin.$_$.v9;
  var bitwiseOr = kotlin_kotlin.$_$.h9;
  var protoOf = kotlin_kotlin.$_$.sb;
  var asIterable = kotlin_kotlin.$_$.vc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var VOID = kotlin_kotlin.$_$.c;
  var Charsets$getInstance = kotlin_io_ktor_ktor_io.$_$.b;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.c1;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.t3;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.g;
  var toByte = kotlin_kotlin.$_$.ub;
  var numberToChar = kotlin_kotlin.$_$.qb;
  var Char$plus_impl_g1l7lx = kotlin_kotlin.$_$.k;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.j;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.u3;
  var charCodeAt = kotlin_kotlin.$_$.ga;
  var isSurrogate = kotlin_kotlin.$_$.ld;
  var encode = kotlin_io_ktor_ktor_io.$_$.r;
  var substring = kotlin_kotlin.$_$.de;
  var takeWhile = kotlin_io_ktor_ktor_io.$_$.b1;
  var charSequenceGet = kotlin_kotlin.$_$.ha;
  var charSequenceLength = kotlin_kotlin.$_$.ia;
  var charSequenceSubSequence = kotlin_kotlin.$_$.ja;
  var decodeToString = kotlin_kotlin.$_$.ad;
  var Exception = kotlin_kotlin.$_$.if;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.z3;
  var captureStack = kotlin_kotlin.$_$.da;
  var Char$minus_impl_uffpsb_0 = kotlin_kotlin.$_$.i;
  var canRead = kotlin_io_ktor_ktor_io.$_$.x;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var Char$rangeTo_impl_xoa3kz = kotlin_kotlin.$_$.l;
  var plus = kotlin_kotlin.$_$.h7;
  var plus_0 = kotlin_kotlin.$_$.i7;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var last = kotlin_kotlin.$_$.b7;
  var emptyList = kotlin_kotlin.$_$.k6;
  var equals = kotlin_kotlin.$_$.na;
  var getStringHashCode = kotlin_kotlin.$_$.ra;
  var hashCode = kotlin_kotlin.$_$.sa;
  var objectCreate = kotlin_kotlin.$_$.rb;
  var equals_0 = kotlin_kotlin.$_$.dd;
  var Collection = kotlin_kotlin.$_$.z4;
  var isInterface = kotlin_kotlin.$_$.ib;
  var isBlank = kotlin_kotlin.$_$.id;
  var indexOf = kotlin_kotlin.$_$.hd;
  var THROW_CCE = kotlin_kotlin.$_$.qf;
  var isCharSequence = kotlin_kotlin.$_$.eb;
  var trim = kotlin_kotlin.$_$.ue;
  var take = kotlin_kotlin.$_$.ee;
  var substring_0 = kotlin_kotlin.$_$.ce;
  var contains = kotlin_kotlin.$_$.yc;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var startsWith = kotlin_kotlin.$_$.yd;
  var plus_1 = kotlin_kotlin.$_$.j7;
  var forName = kotlin_io_ktor_ktor_io.$_$.s;
  var IllegalArgumentException = kotlin_kotlin.$_$.jf;
  var get_name = kotlin_io_ktor_ktor_io.$_$.t;
  var setOf = kotlin_kotlin.$_$.o7;
  var first = kotlin_kotlin.$_$.ed;
  var last_0 = kotlin_kotlin.$_$.pd;
  var get_lastIndex = kotlin_kotlin.$_$.nd;
  var get_lastIndex_0 = kotlin_kotlin.$_$.z6;
  var StringValuesBuilderImpl = kotlin_io_ktor_ktor_utils.$_$.x;
  var StringValues$static_init = kotlin_io_ktor_ktor_utils.$_$.d;
  var StringValues = kotlin_io_ktor_ktor_utils.$_$.a1;
  var initMetadataForInterface = kotlin_kotlin.$_$.xa;
  var listOf = kotlin_kotlin.$_$.c7;
  var StringValuesImpl$static_init = kotlin_io_ktor_ktor_utils.$_$.b;
  var StringValuesImpl = kotlin_io_ktor_ktor_utils.$_$.y;
  var emptyMap = kotlin_kotlin.$_$.l6;
  var emptySet = kotlin_kotlin.$_$.m6;
  var get = kotlin_io_ktor_ktor_utils.$_$.w;
  var forEach = kotlin_io_ktor_ktor_utils.$_$.v;
  var StringValuesSingleImpl$static_init = kotlin_io_ktor_ktor_utils.$_$.c;
  var StringValuesSingleImpl = kotlin_io_ktor_ktor_utils.$_$.z;
  var toDoubleOrNull = kotlin_kotlin.$_$.ge;
  var LazyThreadSafetyMode$NONE$getInstance = kotlin_kotlin.$_$.w1;
  var lazy = kotlin_kotlin.$_$.ng;
  var to = kotlin_kotlin.$_$.tg;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.z2;
  var asList = kotlin_kotlin.$_$.p5;
  var Char$compareTo_impl_dm7mnv = kotlin_kotlin.$_$.h;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.e4;
  var toLongOrNull = kotlin_kotlin.$_$.le;
  var listOf_0 = kotlin_kotlin.$_$.d7;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.s5;
  var mapCapacity = kotlin_kotlin.$_$.e7;
  var coerceAtLeast = kotlin_kotlin.$_$.bc;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.h3;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var Comparable = kotlin_kotlin.$_$.cf;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.y2;
  var addAll = kotlin_kotlin.$_$.n5;
  var joinTo = kotlin_kotlin.$_$.x6;
  var toString_1 = kotlin_kotlin.$_$.sg;
  var isWhitespace = kotlin_kotlin.$_$.md;
  var charArrayOf = kotlin_kotlin.$_$.ea;
  var split = kotlin_kotlin.$_$.ud;
  var toMutableList = kotlin_kotlin.$_$.a8;
  var first_0 = kotlin_kotlin.$_$.r6;
  var joinToString = kotlin_kotlin.$_$.w6;
  var startsWith_0 = kotlin_kotlin.$_$.xd;
  var toCharArray = kotlin_io_ktor_ktor_utils.$_$.f1;
  var indexOfAny = kotlin_kotlin.$_$.fd;
  var dropLast = kotlin_kotlin.$_$.i6;
  var IllegalStateException = kotlin_kotlin.$_$.kf;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.k4;
  var indexOf_0 = kotlin_kotlin.$_$.gd;
  var toInt = kotlin_kotlin.$_$.ke;
  var toLowerCasePreservingASCIIRules = kotlin_io_ktor_ktor_utils.$_$.g1;
  var isLowerCase = kotlin_io_ktor_ktor_utils.$_$.d1;
  var appendAll = kotlin_io_ktor_ktor_utils.$_$.b1;
  var startsWith_1 = kotlin_kotlin.$_$.wd;
  var lazy_0 = kotlin_kotlin.$_$.og;
  var getKClassFromExpression = kotlin_kotlin.$_$.lc;
  var PrimitiveKind$STRING$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h2;
  var toSet = kotlin_kotlin.$_$.b8;
  var fromInt = kotlin_kotlin.$_$.o9;
  var CoroutineImpl = kotlin_kotlin.$_$.y8;
  var initMetadataForLambda = kotlin_kotlin.$_$.ya;
  var constructCallableReference = kotlin_kotlin.$_$.la;
  var PlatformUtils$getInstance = kotlin_io_ktor_ktor_utils.$_$.a;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(AsciiBitSet$Companion);
  initMetadataForClass(AsciiBitSet, 'AsciiBitSet');
  initMetadataForClass(URLDecodeException, 'URLDecodeException', VOID, Exception);
  initMetadataForCompanion(ContentDisposition$Companion);
  initMetadataForClass(HeaderValueWithParameters, 'HeaderValueWithParameters');
  initMetadataForClass(ContentDisposition, 'ContentDisposition', VOID, HeaderValueWithParameters);
  initMetadataForCompanion(ContentType$Companion);
  initMetadataForObject(ContentType$Application, 'Application');
  initMetadataForObject(ContentType$Image, 'Image');
  initMetadataForObject(ContentType$MultiPart, 'MultiPart');
  initMetadataForObject(ContentType$Text, 'Text');
  initMetadataForObject(ContentType$Video, 'Video');
  initMetadataForClass(ContentType, 'ContentType', VOID, HeaderValueWithParameters);
  initMetadataForClass(BadContentTypeFormatException, 'BadContentTypeFormatException', VOID, Exception);
  initMetadataForCompanion(HeaderValueWithParameters$Companion);
  initMetadataForClass(HeadersBuilder, 'HeadersBuilder', HeadersBuilder, StringValuesBuilderImpl);
  initMetadataForCompanion(Headers$Companion);
  initMetadataForInterface(Headers, 'Headers', VOID, VOID, [StringValues]);
  initMetadataForClass(HeadersImpl, 'HeadersImpl', HeadersImpl, StringValuesImpl, [Headers]);
  initMetadataForObject(EmptyHeaders, 'EmptyHeaders', VOID, VOID, [Headers]);
  initMetadataForClass(HeadersSingleImpl, 'HeadersSingleImpl', VOID, StringValuesSingleImpl, [Headers]);
  initMetadataForClass(HeaderValueParam, 'HeaderValueParam');
  initMetadataForClass(HeaderValue, 'HeaderValue');
  initMetadataForObject(HttpHeaders, 'HttpHeaders');
  initMetadataForClass(UnsafeHeaderException, 'UnsafeHeaderException', VOID, IllegalArgumentException);
  initMetadataForClass(IllegalHeaderNameException, 'IllegalHeaderNameException', VOID, IllegalArgumentException);
  initMetadataForClass(IllegalHeaderValueException, 'IllegalHeaderValueException', VOID, IllegalArgumentException);
  initMetadataForCompanion(HttpMethod$Companion);
  initMetadataForClass(HttpMethod, 'HttpMethod');
  initMetadataForCompanion(HttpProtocolVersion$Companion);
  initMetadataForClass(HttpProtocolVersion, 'HttpProtocolVersion');
  initMetadataForCompanion(HttpStatusCode$Companion);
  initMetadataForClass(HttpStatusCode, 'HttpStatusCode', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Parameters$Companion);
  initMetadataForInterface(Parameters, 'Parameters', VOID, VOID, [StringValues]);
  initMetadataForObject(EmptyParameters, 'EmptyParameters', VOID, VOID, [Parameters]);
  initMetadataForClass(ParametersBuilderImpl, 'ParametersBuilderImpl', ParametersBuilderImpl, StringValuesBuilderImpl);
  initMetadataForClass(ParametersImpl, 'ParametersImpl', ParametersImpl, StringValuesImpl, [Parameters]);
  initMetadataForCompanion(URLBuilder$Companion);
  initMetadataForClass(URLBuilder, 'URLBuilder', URLBuilder);
  initMetadataForClass(URLParserException, 'URLParserException', VOID, IllegalStateException);
  initMetadataForCompanion(URLProtocol$Companion);
  initMetadataForClass(URLProtocol, 'URLProtocol');
  initMetadataForCompanion(Url$Companion);
  initMetadataForClass(Url_0, 'Url', VOID, VOID, VOID, VOID, VOID, {0: UrlSerializer$getInstance});
  initMetadataForObject(UrlSerializer, 'UrlSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(UrlDecodedParametersBuilder, 'UrlDecodedParametersBuilder');
  initMetadataForClass(OutgoingContent, 'OutgoingContent');
  initMetadataForClass(OutgoingContent$ByteArrayContent, 'ByteArrayContent', VOID, OutgoingContent);
  initMetadataForClass(ByteArrayContent, 'ByteArrayContent', VOID, OutgoingContent$ByteArrayContent);
  initMetadataForLambda(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s, CoroutineImpl, VOID, [0]);
  initMetadataForLambda(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6, CoroutineImpl, VOID, [0]);
  initMetadataForLambda(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94, CoroutineImpl, VOID, [0]);
  initMetadataForClass(PartData, 'PartData');
  initMetadataForClass(PartData$FormItem, 'FormItem', VOID, PartData);
  initMetadataForClass(PartData$FileItem, 'FileItem', VOID, PartData);
  initMetadataForClass(PartData$BinaryItem, 'BinaryItem', VOID, PartData);
  initMetadataForClass(PartData$BinaryChannelItem, 'BinaryChannelItem', VOID, PartData);
  initMetadataForInterface(MultiPartData, 'MultiPartData', VOID, VOID, VOID, [0]);
  initMetadataForObject(NullBody, 'NullBody');
  initMetadataForClass(OutgoingContent$NoContent, 'NoContent', VOID, OutgoingContent);
  initMetadataForClass(OutgoingContent$ReadChannelContent, 'ReadChannelContent', VOID, OutgoingContent);
  initMetadataForClass(OutgoingContent$WriteChannelContent, 'WriteChannelContent', VOID, OutgoingContent, VOID, [1]);
  initMetadataForClass(OutgoingContent$ProtocolUpgrade, 'ProtocolUpgrade', VOID, OutgoingContent, VOID, [4]);
  initMetadataForClass(OutgoingContent$ContentWrapper, 'ContentWrapper', VOID, OutgoingContent);
  initMetadataForClass(TextContent, 'TextContent', VOID, OutgoingContent$ByteArrayContent);
  //endregion
  var AsciiBitSet$Companion$instance;
  function AsciiBitSet$containsCode($this, code) {
    if (!((code >>> 7 | 0) === 0))
      return false;
    var bits = code < 64 ? $this.a2g_1 : $this.b2g_1;
    return equalsLong(bitwiseAnd(shiftRightUnsigned(bits, code), new Long(1, 0)), new Long(1, 0));
  }
  function AsciiBitSet$Companion() {
  }
  protoOf(AsciiBitSet$Companion).c2g = function (chars) {
    var low = new Long(0, 0);
    var high = new Long(0, 0);
    var _iterator__ex2g4s = chars.t();
    while (_iterator__ex2g4s.u()) {
      var char = _iterator__ex2g4s.v().x1_1;
      // Inline function 'kotlin.code' call
      var code = Char$toInt_impl_972ymf(char);
      // Inline function 'kotlin.require' call
      if (!(code < 128)) {
        var message = "Only ASCII characters are supported, got '" + toString(char) + "' (code " + code + ')';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
      }
      if (code < 64)
        low = bitwiseOr(low, shiftLeft(new Long(1, 0), code));
      else
        high = bitwiseOr(high, shiftLeft(new Long(1, 0), code));
    }
    return new AsciiBitSet(low, high);
  };
  protoOf(AsciiBitSet$Companion).d2g = function (chars) {
    return this.c2g(asIterable(chars));
  };
  function AsciiBitSet(low, high) {
    this.a2g_1 = low;
    this.b2g_1 = high;
  }
  protoOf(AsciiBitSet).sj = function (char) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(char);
    return AsciiBitSet$containsCode(this, tmp$ret$0);
  };
  protoOf(AsciiBitSet).e2g = function (byte) {
    return AsciiBitSet$containsCode(this, byte);
  };
  protoOf(AsciiBitSet).f2g = function (other) {
    return new AsciiBitSet(bitwiseOr(this.a2g_1, other.a2g_1), bitwiseOr(this.b2g_1, other.b2g_1));
  };
  var CacheControl$Visibility$static_init_state;
  function get_URL_ALPHABET() {
    _init_properties_Codecs_kt__fudxxf();
    return URL_ALPHABET;
  }
  var URL_ALPHABET;
  function get_HEX_ALPHABET() {
    _init_properties_Codecs_kt__fudxxf();
    return HEX_ALPHABET;
  }
  var HEX_ALPHABET;
  function get_URL_PROTOCOL_PART() {
    _init_properties_Codecs_kt__fudxxf();
    return URL_PROTOCOL_PART;
  }
  var URL_PROTOCOL_PART;
  function get_VALID_PATH_PART() {
    _init_properties_Codecs_kt__fudxxf();
    return VALID_PATH_PART;
  }
  var VALID_PATH_PART;
  var ATTRIBUTE_CHARACTERS;
  function get_URL_PARAMETER_CHARS() {
    _init_properties_Codecs_kt__fudxxf();
    return URL_PARAMETER_CHARS;
  }
  var URL_PARAMETER_CHARS;
  function encodeURLParameter(_this__u8e3s4, spaceToPlus) {
    spaceToPlus = spaceToPlus === VOID ? false : spaceToPlus;
    _init_properties_Codecs_kt__fudxxf();
    var content = toByteArray(_this__u8e3s4, Charsets$getInstance().n27_1);
    // Inline function 'kotlin.text.buildString' call
    var capacity = content.length;
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    var inductionVariable = 0;
    var last = content.length;
    while (inductionVariable < last) {
      var byte = content[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (get_URL_PARAMETER_CHARS().e2g(byte))
        this_0.s(numberToChar(byte));
      else {
        var tmp;
        if (spaceToPlus) {
          // Inline function 'kotlin.code' call
          var this_1 = Char$__init__impl__fq95zl(32);
          var tmp$ret$3 = Char$toInt_impl_972ymf(this_1);
          tmp = byte === toByte(tmp$ret$3);
        } else {
          tmp = false;
        }
        if (tmp)
          this_0.s(Char$__init__impl__fq95zl(43));
        else {
          appendPercentEncoded(this_0, byte);
        }
      }
    }
    return this_0.toString();
  }
  function appendPercentEncoded(_this__u8e3s4, byte) {
    _init_properties_Codecs_kt__fudxxf();
    var code = byte & 255;
    _this__u8e3s4.s(Char$__init__impl__fq95zl(37));
    _this__u8e3s4.s(hexDigitToChar(code >> 4));
    _this__u8e3s4.s(hexDigitToChar(code & 15));
  }
  function hexDigitToChar(digit) {
    _init_properties_Codecs_kt__fudxxf();
    return (0 <= digit ? digit <= 9 : false) ? Char$plus_impl_g1l7lx(Char$__init__impl__fq95zl(48), digit) : Char$minus_impl_uffpsb(Char$plus_impl_g1l7lx(Char$__init__impl__fq95zl(65), digit), 10);
  }
  function encodeURLParameterValue(_this__u8e3s4) {
    _init_properties_Codecs_kt__fudxxf();
    return encodeURLParameter(_this__u8e3s4, true);
  }
  function decodeURLPart(_this__u8e3s4, start, end, charset) {
    start = start === VOID ? 0 : start;
    end = end === VOID ? _this__u8e3s4.length : end;
    charset = charset === VOID ? Charsets$getInstance().n27_1 : charset;
    _init_properties_Codecs_kt__fudxxf();
    return decodeScan(_this__u8e3s4, start, end, false, charset);
  }
  function encodeURLQueryComponent(_this__u8e3s4, encodeFull, spaceToPlus, charset) {
    encodeFull = encodeFull === VOID ? false : encodeFull;
    spaceToPlus = spaceToPlus === VOID ? false : spaceToPlus;
    charset = charset === VOID ? Charsets$getInstance().n27_1 : charset;
    _init_properties_Codecs_kt__fudxxf();
    var content = toByteArray(_this__u8e3s4, charset);
    // Inline function 'kotlin.text.buildString' call
    var capacity = content.length;
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    var inductionVariable = 0;
    var last = content.length;
    while (inductionVariable < last) {
      var byte = content[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(32);
      var tmp$ret$3 = Char$toInt_impl_972ymf(this_1);
      if (byte === toByte(tmp$ret$3))
        if (spaceToPlus)
          this_0.s(Char$__init__impl__fq95zl(43));
        else
          this_0.q('%20');
      else {
        if (get_URL_ALPHABET().e2g(byte) || (!encodeFull && get_URL_PROTOCOL_PART().e2g(byte)))
          this_0.s(numberToChar(byte));
        else {
          appendPercentEncoded(this_0, byte);
        }
      }
    }
    return this_0.toString();
  }
  function decodeURLQueryComponent(_this__u8e3s4, start, end, plusIsSpace, charset) {
    start = start === VOID ? 0 : start;
    end = end === VOID ? _this__u8e3s4.length : end;
    plusIsSpace = plusIsSpace === VOID ? false : plusIsSpace;
    charset = charset === VOID ? Charsets$getInstance().n27_1 : charset;
    _init_properties_Codecs_kt__fudxxf();
    return decodeScan(_this__u8e3s4, start, end, plusIsSpace, charset);
  }
  function encodeURLPathPart(_this__u8e3s4) {
    _init_properties_Codecs_kt__fudxxf();
    return encodeURLPath(_this__u8e3s4, true);
  }
  function encodeURLPath(_this__u8e3s4, encodeSlash, encodeEncoded) {
    encodeSlash = encodeSlash === VOID ? false : encodeSlash;
    encodeEncoded = encodeEncoded === VOID ? true : encodeEncoded;
    _init_properties_Codecs_kt__fudxxf();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    var charset = Charsets$getInstance().n27_1;
    var index = 0;
    $l$loop_1: while (index < _this__u8e3s4.length) {
      var current = charCodeAt(_this__u8e3s4, index);
      if (!encodeSlash && current === Char$__init__impl__fq95zl(47) || get_URL_ALPHABET().sj(current) || get_VALID_PATH_PART().sj(current)) {
        this_0.s(current);
        index = index + 1 | 0;
        continue $l$loop_1;
      }
      if (!encodeEncoded && current === Char$__init__impl__fq95zl(37) && (index + 2 | 0) < _this__u8e3s4.length && get_HEX_ALPHABET().sj(charCodeAt(_this__u8e3s4, index + 1 | 0)) && get_HEX_ALPHABET().sj(charCodeAt(_this__u8e3s4, index + 2 | 0))) {
        this_0.s(current);
        this_0.s(charCodeAt(_this__u8e3s4, index + 1 | 0));
        this_0.s(charCodeAt(_this__u8e3s4, index + 2 | 0));
        index = index + 3 | 0;
        continue $l$loop_1;
      }
      // Inline function 'kotlin.code' call
      if (Char$toInt_impl_972ymf(current) < 128) {
        // Inline function 'kotlin.code' call
        var tmp$ret$4 = Char$toInt_impl_972ymf(current);
        appendPercentEncoded(this_0, toByte(tmp$ret$4));
        index = index + 1 | 0;
        continue $l$loop_1;
      }
      var symbolSize = isSurrogate(current) ? 2 : 1;
      var tmp = encode(charset.q27(), _this__u8e3s4, index, index + symbolSize | 0);
      forEach_0(tmp, encodeURLPath$lambda(this_0));
      index = index + symbolSize | 0;
    }
    return this_0.toString();
  }
  function decodeScan(_this__u8e3s4, start, end, plusIsSpace, charset) {
    _init_properties_Codecs_kt__fudxxf();
    var inductionVariable = start;
    if (inductionVariable < end)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ch = charCodeAt(_this__u8e3s4, index);
        if (ch === Char$__init__impl__fq95zl(37) || (plusIsSpace && ch === Char$__init__impl__fq95zl(43))) {
          return decodeImpl(_this__u8e3s4, start, end, index, plusIsSpace, charset);
        }
      }
       while (inductionVariable < end);
    return start === 0 && end === _this__u8e3s4.length ? toString_0(_this__u8e3s4) : substring(_this__u8e3s4, start, end);
  }
  function forEach_0(_this__u8e3s4, block) {
    _init_properties_Codecs_kt__fudxxf();
    takeWhile(_this__u8e3s4, forEach$lambda(block));
  }
  function decodeImpl(_this__u8e3s4, start, end, prefixEnd, plusIsSpace, charset) {
    _init_properties_Codecs_kt__fudxxf();
    var length = end - start | 0;
    var sbSize = length > 255 ? length / 3 | 0 : length;
    var sb = StringBuilder$StringBuilder_init_$Create$(sbSize);
    if (prefixEnd > start) {
      sb.ic(_this__u8e3s4, start, prefixEnd);
    }
    var index = prefixEnd;
    var bytes = null;
    while (index < end) {
      var c = charSequenceGet(_this__u8e3s4, index);
      if (plusIsSpace && c === Char$__init__impl__fq95zl(43)) {
        sb.s(Char$__init__impl__fq95zl(32));
        index = index + 1 | 0;
      } else if (c === Char$__init__impl__fq95zl(37)) {
        if (bytes == null) {
          bytes = new Int8Array((end - index | 0) / 3 | 0);
        }
        var count = 0;
        while (index < end && charSequenceGet(_this__u8e3s4, index) === Char$__init__impl__fq95zl(37)) {
          if ((index + 2 | 0) >= end) {
            // Inline function 'kotlin.text.substring' call
            var startIndex = index;
            var endIndex = charSequenceLength(_this__u8e3s4);
            var tmp$ret$0 = toString_0(charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex));
            throw new URLDecodeException('Incomplete trailing HEX escape: ' + tmp$ret$0 + ', in ' + toString_0(_this__u8e3s4) + ' at ' + index);
          }
          var digit1 = charToHexDigit(charSequenceGet(_this__u8e3s4, index + 1 | 0));
          var digit2 = charToHexDigit(charSequenceGet(_this__u8e3s4, index + 2 | 0));
          if (digit1 === -1 || digit2 === -1) {
            throw new URLDecodeException('Wrong HEX escape: %' + toString(charSequenceGet(_this__u8e3s4, index + 1 | 0)) + toString(charSequenceGet(_this__u8e3s4, index + 2 | 0)) + ', in ' + toString_0(_this__u8e3s4) + ', at ' + index);
          }
          var tmp = bytes;
          var _unary__edvuaz = count;
          count = _unary__edvuaz + 1 | 0;
          tmp[_unary__edvuaz] = toByte(imul(digit1, 16) + digit2 | 0);
          index = index + 3 | 0;
        }
        sb.q(decodeToString(bytes, 0, 0 + count | 0));
      } else {
        sb.s(c);
        index = index + 1 | 0;
      }
    }
    return sb.toString();
  }
  function URLDecodeException(message) {
    Exception$Exception_init_$Init$(message, this);
    captureStack(this, URLDecodeException);
  }
  function charToHexDigit(c2) {
    _init_properties_Codecs_kt__fudxxf();
    return (Char$__init__impl__fq95zl(48) <= c2 ? c2 <= Char$__init__impl__fq95zl(57) : false) ? Char$minus_impl_uffpsb_0(c2, Char$__init__impl__fq95zl(48)) : (Char$__init__impl__fq95zl(65) <= c2 ? c2 <= Char$__init__impl__fq95zl(70) : false) ? Char$minus_impl_uffpsb_0(c2, Char$__init__impl__fq95zl(65)) + 10 | 0 : (Char$__init__impl__fq95zl(97) <= c2 ? c2 <= Char$__init__impl__fq95zl(102) : false) ? Char$minus_impl_uffpsb_0(c2, Char$__init__impl__fq95zl(97)) + 10 | 0 : -1;
  }
  function encodeURLPath$lambda($$this$buildString) {
    return function (it) {
      appendPercentEncoded($$this$buildString, it);
      return Unit$instance;
    };
  }
  function forEach$lambda($block) {
    return function (buffer) {
      while (canRead(buffer)) {
        $block(buffer.f17());
      }
      return true;
    };
  }
  var properties_initialized_Codecs_kt_hkj9s1;
  function _init_properties_Codecs_kt__fudxxf() {
    var state = properties_initialized_Codecs_kt_hkj9s1;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Codecs_kt_hkj9s1 = 0;
    try {
      URL_ALPHABET = AsciiBitSet$Companion$instance.c2g(plus_0(plus(Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(122)), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(65), Char$__init__impl__fq95zl(90))), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(57))));
      HEX_ALPHABET = AsciiBitSet$Companion$instance.c2g(plus_0(plus(Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(102)), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(65), Char$__init__impl__fq95zl(70))), Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(57))));
      URL_PROTOCOL_PART = AsciiBitSet$Companion$instance.d2g(":/?#[]@!$&'()*,;=-._~+");
      VALID_PATH_PART = AsciiBitSet$Companion$instance.d2g(":@!$&'()*+,;=-._~");
      ATTRIBUTE_CHARACTERS = get_URL_ALPHABET().f2g(AsciiBitSet$Companion$instance.d2g('!#$&+-.^_`|~'));
      URL_PARAMETER_CHARS = get_URL_ALPHABET().f2g(AsciiBitSet$Companion$instance.d2g('-._~'));
    } catch ($p) {
      var reason = $p;
      properties_initialized_Codecs_kt_hkj9s1 = 2;
      staticInitializationFailure(reason);
    }
  }
  var ContentDisposition$Companion$instance;
  function ContentDisposition$Companion$getInstance() {
    ContentDisposition$static_init();
    return ContentDisposition$Companion$instance;
  }
  var ContentDisposition$static_init_state;
  function ContentDisposition$static_init() {
    var state = ContentDisposition$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ContentDisposition);
    }
    ContentDisposition$static_init_state = 0;
    try {
      if (ContentDisposition$Companion$instance == null)
        new ContentDisposition$Companion();
    } catch ($p) {
      var reason = $p;
      ContentDisposition$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ContentDisposition$Companion() {
    ContentDisposition$Companion$instance = this;
    this.g2g_1 = new ContentDisposition('file');
    this.h2g_1 = new ContentDisposition('mixed');
    this.i2g_1 = new ContentDisposition('attachment');
    this.j2g_1 = new ContentDisposition('inline');
  }
  protoOf(ContentDisposition$Companion).xn = function (value) {
    // Inline function 'io.ktor.http.HeaderValueWithParameters$Companion.parse' call
    var headerValue = last(parseHeaderValue(value));
    var tmp0 = headerValue.k2g_1;
    var p = headerValue.l2g_1;
    return new ContentDisposition(tmp0, p);
  };
  function ContentDisposition(disposition, parameters) {
    ContentDisposition$Companion$getInstance();
    parameters = parameters === VOID ? emptyList() : parameters;
    ContentDisposition$static_init();
    HeaderValueWithParameters.call(this, disposition, parameters);
  }
  protoOf(ContentDisposition).p2g = function () {
    return this.q2g_1;
  };
  protoOf(ContentDisposition).equals = function (other) {
    var tmp;
    var tmp_0;
    if (other instanceof ContentDisposition) {
      tmp_0 = this.p2g() === other.p2g();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(this.r2g_1, other.r2g_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContentDisposition).hashCode = function () {
    return imul(getStringHashCode(this.p2g()), 31) + hashCode(this.r2g_1) | 0;
  };
  var textSubTypes;
  var ContentType$Companion$instance;
  function ContentType$Companion$getInstance() {
    ContentType$static_init();
    return ContentType$Companion$instance;
  }
  var ContentType$Application$instance;
  function ContentType$Application$getInstance() {
    if (ContentType$Application$instance == null)
      new ContentType$Application();
    return ContentType$Application$instance;
  }
  var ContentType$Image$instance;
  function ContentType$Image$getInstance() {
    if (ContentType$Image$instance == null)
      new ContentType$Image();
    return ContentType$Image$instance;
  }
  var ContentType$MultiPart$instance;
  function ContentType$MultiPart$getInstance() {
    if (ContentType$MultiPart$instance == null)
      new ContentType$MultiPart();
    return ContentType$MultiPart$instance;
  }
  var ContentType$Text$instance;
  function ContentType$Text$getInstance() {
    if (ContentType$Text$instance == null)
      new ContentType$Text();
    return ContentType$Text$instance;
  }
  var ContentType$Video$instance;
  function ContentType$Video$getInstance() {
    if (ContentType$Video$instance == null)
      new ContentType$Video();
    return ContentType$Video$instance;
  }
  var ContentType$static_init_state;
  function ContentType$static_init() {
    var state = ContentType$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ContentType);
    }
    ContentType$static_init_state = 0;
    try {
      if (ContentType$Companion$instance == null)
        new ContentType$Companion();
    } catch ($p) {
      var reason = $p;
      ContentType$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ContentType$ContentType_init_$Init$(contentType, contentSubtype, parameters, $this) {
    parameters = parameters === VOID ? emptyList() : parameters;
    ContentType$static_init();
    ContentType.call($this, contentType, contentSubtype, contentType + '/' + contentSubtype, parameters);
    return $this;
  }
  function ContentType$ContentType_init_$Create$(contentType, contentSubtype, parameters) {
    return ContentType$ContentType_init_$Init$(contentType, contentSubtype, parameters, objectCreate(protoOf(ContentType)));
  }
  function ContentType$hasParameter($this, name, value) {
    switch ($this.r2g_1.d1()) {
      case 0:
        var tmp = false;
        break;
      case 1:
        // Inline function 'kotlin.let' call

        var it = $this.r2g_1.h1(0);
        tmp = (equals_0(it.t2g_1, name, true) && equals_0(it.u2g_1, value, true));
        break;
      default:
        var tmp0 = $this.r2g_1;
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0, Collection)) {
            tmp_0 = tmp0.r();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$2 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.t();
          while (_iterator__ex2g4s.u()) {
            var element = _iterator__ex2g4s.v();
            if (equals_0(element.t2g_1, name, true) && equals_0(element.u2g_1, value, true)) {
              tmp$ret$2 = true;
              break $l$block_0;
            }
          }
          tmp$ret$2 = false;
        }

        tmp = tmp$ret$2;
        break;
    }
    return tmp;
  }
  function ContentType$Companion() {
    ContentType$Companion$instance = this;
    this.w2g_1 = ContentType$ContentType_init_$Create$('*', '*');
  }
  protoOf(ContentType$Companion).xn = function (value) {
    if (isBlank(value))
      return this.w2g_1;
    // Inline function 'io.ktor.http.HeaderValueWithParameters$Companion.parse' call
    var headerValue = last(parseHeaderValue(value));
    var tmp0 = headerValue.k2g_1;
    var parameters = headerValue.l2g_1;
    var slash = indexOf(tmp0, Char$__init__impl__fq95zl(47));
    if (slash === -1) {
      // Inline function 'kotlin.text.trim' call
      if (toString_0(trim(isCharSequence(tmp0) ? tmp0 : THROW_CCE())) === '*')
        return ContentType$Companion$getInstance().w2g_1;
      throw new BadContentTypeFormatException(value);
    }
    // Inline function 'kotlin.text.trim' call
    var this_0 = take(tmp0, slash);
    var type = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(type) === 0) {
      throw new BadContentTypeFormatException(value);
    }
    // Inline function 'kotlin.text.trim' call
    var this_1 = substring_0(tmp0, slash + 1 | 0);
    var subtype = toString_0(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
    if (contains(type, Char$__init__impl__fq95zl(32)) || contains(subtype, Char$__init__impl__fq95zl(32))) {
      throw new BadContentTypeFormatException(value);
    }
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(subtype) === 0) {
      tmp = true;
    } else {
      tmp = contains(subtype, Char$__init__impl__fq95zl(47));
    }
    if (tmp) {
      throw new BadContentTypeFormatException(value);
    }
    return ContentType$ContentType_init_$Create$(type, subtype, parameters);
  };
  function ContentType$Application() {
    ContentType$Application$instance = this;
    this.x2g_1 = 'application';
    this.y2g_1 = ContentType$ContentType_init_$Create$('application', '*');
    this.z2g_1 = ContentType$ContentType_init_$Create$('application', 'atom+xml');
    this.a2h_1 = ContentType$ContentType_init_$Create$('application', 'cbor');
    this.b2h_1 = ContentType$ContentType_init_$Create$('application', 'json');
    this.c2h_1 = ContentType$ContentType_init_$Create$('application', 'hal+json');
    this.d2h_1 = ContentType$ContentType_init_$Create$('application', 'javascript');
    this.e2h_1 = ContentType$ContentType_init_$Create$('application', 'octet-stream');
    this.f2h_1 = ContentType$ContentType_init_$Create$('application', 'rss+xml');
    this.g2h_1 = ContentType$ContentType_init_$Create$('application', 'soap+xml');
    this.h2h_1 = ContentType$ContentType_init_$Create$('application', 'xml');
    this.i2h_1 = ContentType$ContentType_init_$Create$('application', 'xml-dtd');
    this.j2h_1 = ContentType$ContentType_init_$Create$('application', 'yaml');
    this.k2h_1 = ContentType$ContentType_init_$Create$('application', 'zip');
    this.l2h_1 = ContentType$ContentType_init_$Create$('application', 'gzip');
    this.m2h_1 = ContentType$ContentType_init_$Create$('application', 'x-www-form-urlencoded');
    this.n2h_1 = ContentType$ContentType_init_$Create$('application', 'pdf');
    this.o2h_1 = ContentType$ContentType_init_$Create$('application', 'vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    this.p2h_1 = ContentType$ContentType_init_$Create$('application', 'vnd.openxmlformats-officedocument.wordprocessingml.document');
    this.q2h_1 = ContentType$ContentType_init_$Create$('application', 'vnd.openxmlformats-officedocument.presentationml.presentation');
    this.r2h_1 = ContentType$ContentType_init_$Create$('application', 'protobuf');
    this.s2h_1 = ContentType$ContentType_init_$Create$('application', 'wasm');
    this.t2h_1 = ContentType$ContentType_init_$Create$('application', 'problem+json');
    this.u2h_1 = ContentType$ContentType_init_$Create$('application', 'problem+xml');
  }
  function ContentType$Image() {
    ContentType$Image$instance = this;
    this.v2h_1 = 'image';
    this.w2h_1 = ContentType$ContentType_init_$Create$('image', '*');
    this.x2h_1 = ContentType$ContentType_init_$Create$('image', 'apng');
    this.y2h_1 = ContentType$ContentType_init_$Create$('image', 'avif');
    this.z2h_1 = ContentType$ContentType_init_$Create$('image', 'bmp');
    this.a2i_1 = ContentType$ContentType_init_$Create$('image', 'gif');
    this.b2i_1 = ContentType$ContentType_init_$Create$('image', 'heic');
    this.c2i_1 = ContentType$ContentType_init_$Create$('image', 'heif');
    this.d2i_1 = ContentType$ContentType_init_$Create$('image', 'jpeg');
    this.e2i_1 = ContentType$ContentType_init_$Create$('image', 'jxl');
    this.f2i_1 = ContentType$ContentType_init_$Create$('image', 'png');
    this.g2i_1 = ContentType$ContentType_init_$Create$('image', 'svg+xml');
    this.h2i_1 = ContentType$ContentType_init_$Create$('image', 'tiff');
    this.i2i_1 = ContentType$ContentType_init_$Create$('image', 'webp');
    this.j2i_1 = ContentType$ContentType_init_$Create$('image', 'x-icon');
  }
  function ContentType$MultiPart() {
    ContentType$MultiPart$instance = this;
    this.k2i_1 = 'multipart';
    this.l2i_1 = ContentType$ContentType_init_$Create$('multipart', '*');
    this.m2i_1 = ContentType$ContentType_init_$Create$('multipart', 'mixed');
    this.n2i_1 = ContentType$ContentType_init_$Create$('multipart', 'alternative');
    this.o2i_1 = ContentType$ContentType_init_$Create$('multipart', 'related');
    this.p2i_1 = ContentType$ContentType_init_$Create$('multipart', 'form-data');
    this.q2i_1 = ContentType$ContentType_init_$Create$('multipart', 'signed');
    this.r2i_1 = ContentType$ContentType_init_$Create$('multipart', 'encrypted');
    this.s2i_1 = ContentType$ContentType_init_$Create$('multipart', 'byteranges');
  }
  protoOf(ContentType$MultiPart).t2i = function (contentType) {
    return startsWith(contentType, 'multipart/', true);
  };
  function ContentType$Text() {
    ContentType$Text$instance = this;
    this.u2i_1 = 'text';
    this.v2i_1 = ContentType$ContentType_init_$Create$('text', '*');
    this.w2i_1 = ContentType$ContentType_init_$Create$('text', 'plain');
    this.x2i_1 = ContentType$ContentType_init_$Create$('text', 'css');
    this.y2i_1 = ContentType$ContentType_init_$Create$('text', 'csv');
    this.z2i_1 = ContentType$ContentType_init_$Create$('text', 'html');
    this.a2j_1 = ContentType$ContentType_init_$Create$('text', 'javascript');
    this.b2j_1 = ContentType$ContentType_init_$Create$('text', 'markdown');
    this.c2j_1 = ContentType$ContentType_init_$Create$('text', 'vcard');
    this.d2j_1 = ContentType$ContentType_init_$Create$('text', 'xml');
    this.e2j_1 = ContentType$ContentType_init_$Create$('text', 'event-stream');
  }
  function ContentType$Video() {
    ContentType$Video$instance = this;
    this.f2j_1 = 'video';
    this.g2j_1 = ContentType$ContentType_init_$Create$('video', '*');
    this.h2j_1 = ContentType$ContentType_init_$Create$('video', 'mpeg');
    this.i2j_1 = ContentType$ContentType_init_$Create$('video', 'mp4');
    this.j2j_1 = ContentType$ContentType_init_$Create$('video', 'ogg');
    this.k2j_1 = ContentType$ContentType_init_$Create$('video', 'quicktime');
  }
  function ContentType(contentType, contentSubtype, existingContent, parameters) {
    ContentType$Companion$getInstance();
    parameters = parameters === VOID ? emptyList() : parameters;
    ContentType$static_init();
    HeaderValueWithParameters.call(this, existingContent, parameters);
    this.n2j_1 = contentType;
    this.o2j_1 = contentSubtype;
  }
  protoOf(ContentType).p2j = function (name, value) {
    if (ContentType$hasParameter(this, name, value))
      return this;
    return new ContentType(this.n2j_1, this.o2j_1, this.q2g_1, plus_1(this.r2g_1, HeaderValueParam$HeaderValueParam_init_$Create$(name, value)));
  };
  protoOf(ContentType).q2j = function (pattern) {
    if (!(pattern.n2j_1 === '*') && !equals_0(pattern.n2j_1, this.n2j_1, true)) {
      return false;
    }
    if (!(pattern.o2j_1 === '*') && !equals_0(pattern.o2j_1, this.o2j_1, true)) {
      return false;
    }
    var _iterator__ex2g4s = pattern.r2g_1.t();
    while (_iterator__ex2g4s.u()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.v();
      var patternName = _destruct__k2r9zo.fg();
      var patternValue = _destruct__k2r9zo.gg();
      var tmp;
      if (patternName === '*') {
        var tmp_0;
        if (patternValue === '*') {
          tmp_0 = true;
        } else {
          var tmp0 = this.r2g_1;
          var tmp$ret$0;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_1;
            if (isInterface(tmp0, Collection)) {
              tmp_1 = tmp0.r();
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s_0 = tmp0.t();
            while (_iterator__ex2g4s_0.u()) {
              var element = _iterator__ex2g4s_0.v();
              if (equals_0(element.u2g_1, patternValue, true)) {
                tmp$ret$0 = true;
                break $l$block_0;
              }
            }
            tmp$ret$0 = false;
          }
          tmp_0 = tmp$ret$0;
        }
        tmp = tmp_0;
      } else {
        var value = this.s2g(patternName);
        tmp = patternValue === '*' ? !(value == null) : equals_0(value, patternValue, true);
      }
      var matches = tmp;
      if (!matches) {
        return false;
      }
    }
    return true;
  };
  protoOf(ContentType).equals = function (other) {
    var tmp;
    var tmp_0;
    var tmp_1;
    if (other instanceof ContentType) {
      tmp_1 = equals_0(this.n2j_1, other.n2j_1, true);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = equals_0(this.o2j_1, other.o2j_1, true);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(this.r2g_1, other.r2g_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContentType).hashCode = function () {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.n2j_1.toLowerCase();
    var result = getStringHashCode(tmp$ret$0);
    var tmp = result;
    var tmp_0 = imul(31, result);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = this.o2j_1.toLowerCase();
    result = tmp + (tmp_0 + getStringHashCode(tmp$ret$2) | 0) | 0;
    result = result + imul(31, hashCode(this.r2g_1)) | 0;
    return result;
  };
  function charset(_this__u8e3s4) {
    _init_properties_ContentTypes_kt__i9dj34();
    var tmp0_safe_receiver = _this__u8e3s4.s2g('charset');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp_0;
      try {
        tmp_0 = forName(Charsets$getInstance(), tmp0_safe_receiver);
      } catch ($p) {
        var tmp_1;
        if ($p instanceof IllegalArgumentException) {
          var _unused_var__etf5q3 = $p;
          tmp_1 = null;
        } else {
          throw $p;
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function withCharset(_this__u8e3s4, charset) {
    _init_properties_ContentTypes_kt__i9dj34();
    return _this__u8e3s4.p2j('charset', get_name(charset));
  }
  function BadContentTypeFormatException(value) {
    Exception$Exception_init_$Init$('Bad Content-Type format: ' + value, this);
    captureStack(this, BadContentTypeFormatException);
  }
  var properties_initialized_ContentTypes_kt_1k2nnm;
  function _init_properties_ContentTypes_kt__i9dj34() {
    var state = properties_initialized_ContentTypes_kt_1k2nnm;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ContentTypes_kt_1k2nnm = 0;
    try {
      textSubTypes = setOf(['json', 'ld+json', 'xml', 'xhtml+xml', 'rss+xml', 'atom+xml', 'x-www-form-urlencoded', 'svg+xml']);
    } catch ($p) {
      var reason = $p;
      properties_initialized_ContentTypes_kt_1k2nnm = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_Cookie_kt_v547l2;
  var properties_initialized_DateUtils_kt_j3k3il;
  var properties_initialized_FileContentType_kt_tilreh;
  function get_HeaderFieldValueSeparators() {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    return HeaderFieldValueSeparators;
  }
  var HeaderFieldValueSeparators;
  function append(_this__u8e3s4, name, value) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    _this__u8e3s4.g2b(name, value.toString());
  }
  function isQuoted(_this__u8e3s4) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    if (_this__u8e3s4.length < 2) {
      return false;
    }
    if (!(first(_this__u8e3s4) === Char$__init__impl__fq95zl(34)) || !(last_0(_this__u8e3s4) === Char$__init__impl__fq95zl(34))) {
      return false;
    }
    var startIndex = 1;
    $l$loop: do {
      var index = indexOf(_this__u8e3s4, Char$__init__impl__fq95zl(34), startIndex);
      if (index === get_lastIndex(_this__u8e3s4)) {
        break $l$loop;
      }
      var slashesCount = 0;
      var slashIndex = index - 1 | 0;
      while (charCodeAt(_this__u8e3s4, slashIndex) === Char$__init__impl__fq95zl(92)) {
        slashesCount = slashesCount + 1 | 0;
        slashIndex = slashIndex - 1 | 0;
      }
      if ((slashesCount % 2 | 0) === 0) {
        return false;
      }
      startIndex = index + 1 | 0;
    }
     while (startIndex < _this__u8e3s4.length);
    return true;
  }
  function quote(_this__u8e3s4) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    quoteTo(_this__u8e3s4, this_0);
    return this_0.toString();
  }
  var HeaderValueWithParameters$Companion$instance;
  function HeaderValueWithParameters$Companion() {
  }
  function HeaderValueWithParameters(content, parameters) {
    parameters = parameters === VOID ? emptyList() : parameters;
    this.q2g_1 = content;
    this.r2g_1 = parameters;
  }
  protoOf(HeaderValueWithParameters).s2g = function (name) {
    var inductionVariable = 0;
    var last = get_lastIndex_0(this.r2g_1);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var parameter = this.r2g_1.h1(index);
        if (equals_0(parameter.t2g_1, name, true)) {
          return parameter.u2g_1;
        }
      }
       while (!(index === last));
    return null;
  };
  protoOf(HeaderValueWithParameters).toString = function () {
    var tmp;
    if (this.r2g_1.r()) {
      tmp = this.q2g_1;
    } else {
      var tmp_0 = this.q2g_1.length;
      // Inline function 'kotlin.collections.sumOf' call
      var sum = 0;
      var _iterator__ex2g4s = this.r2g_1.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        sum = sum + ((element.t2g_1.length + element.u2g_1.length | 0) + 3 | 0) | 0;
      }
      var size = tmp_0 + sum | 0;
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder$StringBuilder_init_$Create$(size);
      this_0.q(this.q2g_1);
      var inductionVariable = 0;
      var last = get_lastIndex_0(this.r2g_1);
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var element_0 = this.r2g_1.h1(index);
          this_0.q('; ');
          this_0.q(element_0.t2g_1);
          this_0.q('=');
          // Inline function 'io.ktor.http.escapeIfNeededTo' call
          var this_1 = element_0.u2g_1;
          if (needQuotes(this_1))
            this_0.q(quote(this_1));
          else
            this_0.q(this_1);
        }
         while (!(index === last));
      tmp = this_0.toString();
    }
    return tmp;
  };
  function quoteTo(_this__u8e3s4, out) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    out.q('"');
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = charCodeAt(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var ch = element;
      if (ch === Char$__init__impl__fq95zl(92))
        out.q('\\\\');
      else if (ch === Char$__init__impl__fq95zl(10))
        out.q('\\n');
      else if (ch === Char$__init__impl__fq95zl(13))
        out.q('\\r');
      else if (ch === Char$__init__impl__fq95zl(9))
        out.q('\\t');
      else if (ch === Char$__init__impl__fq95zl(34))
        out.q('\\"');
      else
        out.s(ch);
    }
    out.q('"');
  }
  function needQuotes(_this__u8e3s4) {
    _init_properties_HeaderValueWithParameters_kt__z6luvy();
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0)
      return true;
    if (isQuoted(_this__u8e3s4))
      return false;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = charCodeAt(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (get_HeaderFieldValueSeparators().sj(element))
        return true;
    }
    return false;
  }
  var properties_initialized_HeaderValueWithParameters_kt_yu5xg;
  function _init_properties_HeaderValueWithParameters_kt__z6luvy() {
    var state = properties_initialized_HeaderValueWithParameters_kt_yu5xg;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HeaderValueWithParameters_kt_yu5xg = 0;
    try {
      HeaderFieldValueSeparators = AsciiBitSet$Companion$instance.d2g('()<>@,;:\\"/[]?={} \t\n\r');
    } catch ($p) {
      var reason = $p;
      properties_initialized_HeaderValueWithParameters_kt_yu5xg = 2;
      staticInitializationFailure(reason);
    }
  }
  function HeadersBuilder(size) {
    size = size === VOID ? 8 : size;
    StringValuesBuilderImpl.call(this, true, size);
  }
  protoOf(HeadersBuilder).t2j = function () {
    return new HeadersImpl(this.z2a_1);
  };
  protoOf(HeadersBuilder).a2b = function (name) {
    protoOf(StringValuesBuilderImpl).a2b.call(this, name);
    HttpHeaders$getInstance().t2n(name);
  };
  protoOf(HeadersBuilder).f2b = function (value) {
    protoOf(StringValuesBuilderImpl).f2b.call(this, value);
    HttpHeaders$getInstance().u2n(value);
  };
  var Headers$Companion$instance;
  function Headers$Companion$getInstance() {
    Headers$static_init();
    return Headers$Companion$instance;
  }
  var Headers$static_init_state;
  function Headers$static_init() {
    var state = Headers$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Headers);
    }
    Headers$static_init_state = 0;
    try {
      StringValues$static_init();
      if (Headers$Companion$instance == null)
        new Headers$Companion();
    } catch ($p) {
      var reason = $p;
      Headers$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Headers$Companion() {
    Headers$Companion$instance = this;
    this.v2n_1 = EmptyHeaders$getInstance();
  }
  function Headers() {
  }
  function headersOf(name, value) {
    return new HeadersSingleImpl(name, listOf(value));
  }
  var HeadersImpl$static_init_state;
  function HeadersImpl$static_init() {
    var state = HeadersImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HeadersImpl);
    }
    HeadersImpl$static_init_state = 0;
    try {
      StringValuesImpl$static_init();
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      HeadersImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HeadersImpl(values) {
    values = values === VOID ? emptyMap() : values;
    HeadersImpl$static_init();
    StringValuesImpl.call(this, true, values);
  }
  protoOf(HeadersImpl).toString = function () {
    return 'Headers ' + toString_0(this.w2a());
  };
  var EmptyHeaders$static_init_state;
  function EmptyHeaders$static_init() {
    var state = EmptyHeaders$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(EmptyHeaders);
    }
    EmptyHeaders$static_init_state = 0;
    try {
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      EmptyHeaders$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var EmptyHeaders$instance;
  function EmptyHeaders$getInstance() {
    EmptyHeaders$static_init();
    if (EmptyHeaders$instance == null)
      new EmptyHeaders();
    return EmptyHeaders$instance;
  }
  function EmptyHeaders() {
    EmptyHeaders$instance = this;
    EmptyHeaders$static_init();
  }
  protoOf(EmptyHeaders).b2b = function () {
    return true;
  };
  protoOf(EmptyHeaders).c2b = function (name) {
    return null;
  };
  protoOf(EmptyHeaders).d2b = function () {
    return emptySet();
  };
  protoOf(EmptyHeaders).w2a = function () {
    return emptySet();
  };
  protoOf(EmptyHeaders).r = function () {
    return true;
  };
  protoOf(EmptyHeaders).toString = function () {
    return 'Headers ' + toString_0(this.w2a());
  };
  var HeadersSingleImpl$static_init_state;
  function HeadersSingleImpl$static_init() {
    var state = HeadersSingleImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HeadersSingleImpl);
    }
    HeadersSingleImpl$static_init_state = 0;
    try {
      StringValuesSingleImpl$static_init();
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      HeadersSingleImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HeadersSingleImpl(name, values) {
    HeadersSingleImpl$static_init();
    StringValuesSingleImpl.call(this, true, name, values);
  }
  protoOf(HeadersSingleImpl).toString = function () {
    return 'Headers ' + toString_0(this.w2a());
  };
  function HeaderValueParam$HeaderValueParam_init_$Init$(name, value, $this) {
    HeaderValueParam.call($this, name, value, false);
    return $this;
  }
  function HeaderValueParam$HeaderValueParam_init_$Create$(name, value) {
    return HeaderValueParam$HeaderValueParam_init_$Init$(name, value, objectCreate(protoOf(HeaderValueParam)));
  }
  function HeaderValueParam(name, value, escapeValue) {
    this.t2g_1 = name;
    this.u2g_1 = value;
    this.v2g_1 = escapeValue;
  }
  protoOf(HeaderValueParam).equals = function (other) {
    var tmp;
    var tmp_0;
    if (other instanceof HeaderValueParam) {
      tmp_0 = equals_0(other.t2g_1, this.t2g_1, true);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals_0(other.u2g_1, this.u2g_1, true);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(HeaderValueParam).hashCode = function () {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.t2g_1.toLowerCase();
    var result = getStringHashCode(tmp$ret$0);
    var tmp = result;
    var tmp_0 = imul(31, result);
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = this.u2g_1.toLowerCase();
    result = tmp + (tmp_0 + getStringHashCode(tmp$ret$2) | 0) | 0;
    return result;
  };
  protoOf(HeaderValueParam).fg = function () {
    return this.t2g_1;
  };
  protoOf(HeaderValueParam).gg = function () {
    return this.u2g_1;
  };
  protoOf(HeaderValueParam).toString = function () {
    return 'HeaderValueParam(' + 'name=' + this.t2g_1 + ', ' + 'value=' + this.u2g_1 + ', ' + 'escapeValue=' + this.v2g_1 + ')';
  };
  function HeaderValue(value, params) {
    params = params === VOID ? emptyList() : params;
    this.k2g_1 = value;
    this.l2g_1 = params;
    var tmp0 = this.l2g_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (equals_0(element.t2g_1, 'q', true)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_safe_receiver = tmp$ret$0;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u2g_1;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : toDoubleOrNull(tmp1_safe_receiver);
    var tmp;
    if (tmp2_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (0.0 <= tmp2_safe_receiver ? tmp2_safe_receiver <= 1.0 : false) {
        tmp_0 = tmp2_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp3_elvis_lhs = tmp;
    this.m2g_1 = tmp3_elvis_lhs == null ? 1.0 : tmp3_elvis_lhs;
  }
  protoOf(HeaderValue).toString = function () {
    return 'HeaderValue(' + 'value=' + this.k2g_1 + ', ' + 'params=' + toString_0(this.l2g_1) + ')';
  };
  protoOf(HeaderValue).hashCode = function () {
    var result = getStringHashCode(this.k2g_1);
    result = imul(result, 31) + hashCode(this.l2g_1) | 0;
    return result;
  };
  protoOf(HeaderValue).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HeaderValue))
      return false;
    if (!(this.k2g_1 === other.k2g_1))
      return false;
    if (!equals(this.l2g_1, other.l2g_1))
      return false;
    return true;
  };
  function parseHeaderValue(text) {
    return parseHeaderValue_0(text, false);
  }
  function parseHeaderValue_0(text, parametersOnly) {
    if (text == null) {
      return emptyList();
    }
    var position = 0;
    var tmp = LazyThreadSafetyMode$NONE$getInstance();
    var items = lazy(tmp, parseHeaderValue$lambda);
    while (position <= get_lastIndex(text)) {
      position = parseHeaderValueItem(text, position, items, parametersOnly);
    }
    return valueOrEmpty(items);
  }
  function parseHeaderValueItem(text, start, items, parametersOnly) {
    var position = start;
    var tmp = LazyThreadSafetyMode$NONE$getInstance();
    var parameters = lazy(tmp, parseHeaderValueItem$lambda);
    var valueEnd = parametersOnly ? position : null;
    while (position <= get_lastIndex(text)) {
      var tmp0_subject = charCodeAt(text, position);
      if (tmp0_subject === Char$__init__impl__fq95zl(44)) {
        var tmp1_elvis_lhs = valueEnd;
        items.n1().c1(new HeaderValue(subtrim(text, start, tmp1_elvis_lhs == null ? position : tmp1_elvis_lhs), valueOrEmpty(parameters)));
        return position + 1 | 0;
      } else if (tmp0_subject === Char$__init__impl__fq95zl(59)) {
        if (valueEnd == null)
          valueEnd = position;
        position = parseHeaderValueParameter(text, position + 1 | 0, parameters);
      } else {
        var tmp_0;
        if (parametersOnly) {
          tmp_0 = parseHeaderValueParameter(text, position, parameters);
        } else {
          tmp_0 = position + 1 | 0;
        }
        position = tmp_0;
      }
    }
    var tmp2_elvis_lhs = valueEnd;
    items.n1().c1(new HeaderValue(subtrim(text, start, tmp2_elvis_lhs == null ? position : tmp2_elvis_lhs), valueOrEmpty(parameters)));
    return position;
  }
  function valueOrEmpty(_this__u8e3s4) {
    return _this__u8e3s4.sn() ? _this__u8e3s4.n1() : emptyList();
  }
  function subtrim(_this__u8e3s4, start, end) {
    // Inline function 'kotlin.text.trim' call
    var this_0 = substring(_this__u8e3s4, start, end);
    return toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
  }
  function parseHeaderValueParameter(text, start, parameters) {
    var position = start;
    while (position <= get_lastIndex(text)) {
      var tmp0_subject = charCodeAt(text, position);
      if (tmp0_subject === Char$__init__impl__fq95zl(61)) {
        var _destruct__k2r9zo = parseHeaderValueParameterValue(text, position + 1 | 0);
        var paramEnd = _destruct__k2r9zo.fg();
        var paramValue = _destruct__k2r9zo.gg();
        parseHeaderValueParameter$addParam(parameters, text, start, position, paramValue);
        return paramEnd;
      } else if (tmp0_subject === Char$__init__impl__fq95zl(59) || tmp0_subject === Char$__init__impl__fq95zl(44)) {
        parseHeaderValueParameter$addParam(parameters, text, start, position, '');
        return position;
      } else {
        position = position + 1 | 0;
      }
    }
    parseHeaderValueParameter$addParam(parameters, text, start, position, '');
    return position;
  }
  function parseHeaderValueParameterValue(value, start) {
    if (value.length === start) {
      return to(start, '');
    }
    var position = start;
    if (charCodeAt(value, start) === Char$__init__impl__fq95zl(34)) {
      return parseHeaderValueParameterValueQuoted(value, position + 1 | 0);
    }
    while (position <= get_lastIndex(value)) {
      var tmp0_subject = charCodeAt(value, position);
      if (tmp0_subject === Char$__init__impl__fq95zl(59) || tmp0_subject === Char$__init__impl__fq95zl(44))
        return to(position, subtrim(value, start, position));
      else {
        position = position + 1 | 0;
      }
    }
    return to(position, subtrim(value, start, position));
  }
  function parseHeaderValueParameterValueQuoted(value, start) {
    var position = start;
    var builder = StringBuilder$StringBuilder_init_$Create$_0();
    loop: while (position <= get_lastIndex(value)) {
      var currentChar = charCodeAt(value, position);
      if (currentChar === Char$__init__impl__fq95zl(34) && nextIsDelimiterOrEnd(value, position)) {
        return to(position + 1 | 0, builder.toString());
      } else if (currentChar === Char$__init__impl__fq95zl(92) && position < get_lastIndex(value)) {
        builder.s(charCodeAt(value, position + 1 | 0));
        position = position + 2 | 0;
        continue loop;
      }
      builder.s(currentChar);
      position = position + 1 | 0;
    }
    return to(position, substring(value, start - 1 | 0, position));
  }
  function nextIsDelimiterOrEnd(_this__u8e3s4, start) {
    var position = start + 1 | 0;
    loop: while (position < _this__u8e3s4.length && charCodeAt(_this__u8e3s4, position) === Char$__init__impl__fq95zl(32)) {
      position = position + 1 | 0;
    }
    return position === _this__u8e3s4.length || charCodeAt(_this__u8e3s4, position) === Char$__init__impl__fq95zl(59) || charCodeAt(_this__u8e3s4, position) === Char$__init__impl__fq95zl(44);
  }
  function parseHeaderValue$lambda() {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList$ArrayList_init_$Create$();
  }
  function parseHeaderValueItem$lambda() {
    // Inline function 'kotlin.collections.arrayListOf' call
    return ArrayList$ArrayList_init_$Create$();
  }
  function parseHeaderValueParameter$addParam($parameters, text, start, end, value) {
    var name = subtrim(text, start, end);
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(name) === 0) {
      return Unit$instance;
    }
    $parameters.n1().c1(HeaderValueParam$HeaderValueParam_init_$Create$(name, value));
  }
  function get_ILLEGAL_HEADER_NAME_CHARS() {
    _init_properties_HttpHeaders_kt__8vtb1o();
    return ILLEGAL_HEADER_NAME_CHARS;
  }
  var ILLEGAL_HEADER_NAME_CHARS;
  var HttpHeaders$instance;
  function HttpHeaders$getInstance() {
    if (HttpHeaders$instance == null)
      new HttpHeaders();
    return HttpHeaders$instance;
  }
  function HttpHeaders() {
    HttpHeaders$instance = this;
    this.u2j_1 = 'Accept';
    this.v2j_1 = 'Accept-Charset';
    this.w2j_1 = 'Accept-Encoding';
    this.x2j_1 = 'Accept-Language';
    this.y2j_1 = 'Accept-Ranges';
    this.z2j_1 = 'Age';
    this.a2k_1 = 'Allow';
    this.b2k_1 = 'ALPN';
    this.c2k_1 = 'Authentication-Info';
    this.d2k_1 = 'Authorization';
    this.e2k_1 = 'Cache-Control';
    this.f2k_1 = 'Connection';
    this.g2k_1 = 'Content-Disposition';
    this.h2k_1 = 'Content-Encoding';
    this.i2k_1 = 'Content-Language';
    this.j2k_1 = 'Content-Length';
    this.k2k_1 = 'Content-Location';
    this.l2k_1 = 'Content-Range';
    this.m2k_1 = 'Content-Type';
    this.n2k_1 = 'Cookie';
    this.o2k_1 = 'DASL';
    this.p2k_1 = 'Date';
    this.q2k_1 = 'DAV';
    this.r2k_1 = 'Depth';
    this.s2k_1 = 'Destination';
    this.t2k_1 = 'ETag';
    this.u2k_1 = 'Expect';
    this.v2k_1 = 'Expires';
    this.w2k_1 = 'From';
    this.x2k_1 = 'Forwarded';
    this.y2k_1 = 'Host';
    this.z2k_1 = 'HTTP2-Settings';
    this.a2l_1 = 'If';
    this.b2l_1 = 'If-Match';
    this.c2l_1 = 'If-Modified-Since';
    this.d2l_1 = 'If-None-Match';
    this.e2l_1 = 'If-Range';
    this.f2l_1 = 'If-Schedule-Tag-Match';
    this.g2l_1 = 'If-Unmodified-Since';
    this.h2l_1 = 'Last-Modified';
    this.i2l_1 = 'Location';
    this.j2l_1 = 'Lock-Token';
    this.k2l_1 = 'Link';
    this.l2l_1 = 'Max-Forwards';
    this.m2l_1 = 'MIME-Version';
    this.n2l_1 = 'Ordering-Type';
    this.o2l_1 = 'Origin';
    this.p2l_1 = 'Overwrite';
    this.q2l_1 = 'Position';
    this.r2l_1 = 'Pragma';
    this.s2l_1 = 'Prefer';
    this.t2l_1 = 'Preference-Applied';
    this.u2l_1 = 'Proxy-Authenticate';
    this.v2l_1 = 'Proxy-Authentication-Info';
    this.w2l_1 = 'Proxy-Authorization';
    this.x2l_1 = 'Public-Key-Pins';
    this.y2l_1 = 'Public-Key-Pins-Report-Only';
    this.z2l_1 = 'Range';
    this.a2m_1 = 'Referer';
    this.b2m_1 = 'Retry-After';
    this.c2m_1 = 'Schedule-Reply';
    this.d2m_1 = 'Schedule-Tag';
    this.e2m_1 = 'Sec-WebSocket-Accept';
    this.f2m_1 = 'Sec-WebSocket-Extensions';
    this.g2m_1 = 'Sec-WebSocket-Key';
    this.h2m_1 = 'Sec-WebSocket-Protocol';
    this.i2m_1 = 'Sec-WebSocket-Version';
    this.j2m_1 = 'Server';
    this.k2m_1 = 'Set-Cookie';
    this.l2m_1 = 'SLUG';
    this.m2m_1 = 'Strict-Transport-Security';
    this.n2m_1 = 'TE';
    this.o2m_1 = 'Timeout';
    this.p2m_1 = 'Trailer';
    this.q2m_1 = 'Transfer-Encoding';
    this.r2m_1 = 'Upgrade';
    this.s2m_1 = 'User-Agent';
    this.t2m_1 = 'Vary';
    this.u2m_1 = 'Via';
    this.v2m_1 = 'Warning';
    this.w2m_1 = 'WWW-Authenticate';
    this.x2m_1 = 'Access-Control-Allow-Origin';
    this.y2m_1 = 'Access-Control-Allow-Methods';
    this.z2m_1 = 'Access-Control-Allow-Credentials';
    this.a2n_1 = 'Access-Control-Allow-Headers';
    this.b2n_1 = 'Access-Control-Request-Method';
    this.c2n_1 = 'Access-Control-Request-Headers';
    this.d2n_1 = 'Access-Control-Expose-Headers';
    this.e2n_1 = 'Access-Control-Max-Age';
    this.f2n_1 = 'X-Http-Method-Override';
    this.g2n_1 = 'X-Forwarded-Host';
    this.h2n_1 = 'X-Forwarded-Server';
    this.i2n_1 = 'X-Forwarded-Proto';
    this.j2n_1 = 'X-Forwarded-For';
    this.k2n_1 = 'X-Forwarded-Port';
    this.l2n_1 = 'X-Request-ID';
    this.m2n_1 = 'X-Correlation-ID';
    this.n2n_1 = 'X-Total-Count';
    this.o2n_1 = 'Last-Event-ID';
    this.p2n_1 = 'TDM-Reservation';
    this.q2n_1 = 'TDM-Policy';
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.r2n_1 = ['Transfer-Encoding', 'Upgrade'];
    this.s2n_1 = asList(this.r2n_1);
  }
  protoOf(HttpHeaders).w2n = function (header) {
    var tmp0 = this.r2n_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.any' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (equals_0(element, header, true)) {
          tmp$ret$0 = true;
          break $l$block;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(HttpHeaders).t2n = function (name) {
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(name)) {
      var item = charSequenceGet(name, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (get_ILLEGAL_HEADER_NAME_CHARS().sj(item)) {
        throw new IllegalHeaderNameException(name, _unary__edvuaz);
      }
    }
  };
  protoOf(HttpHeaders).u2n = function (value) {
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(value)) {
      var item = charSequenceGet(value, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (Char$compareTo_impl_dm7mnv(item, Char$__init__impl__fq95zl(32)) < 0 && !(item === Char$__init__impl__fq95zl(9))) {
        throw new IllegalHeaderValueException(value, _unary__edvuaz);
      }
    }
  };
  function UnsafeHeaderException(header) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$('Header(s) ' + header + ' are controlled by the engine and ' + 'cannot be set explicitly', this);
    captureStack(this, UnsafeHeaderException);
  }
  function IllegalHeaderNameException(headerName, position) {
    var tmp = "Header name '" + headerName + "' contains illegal character '" + toString(charCodeAt(headerName, position)) + "'";
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(headerName, position);
    var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
    IllegalArgumentException$IllegalArgumentException_init_$Init$(tmp + (' (code ' + (tmp$ret$0 & 255) + ')'), this);
    captureStack(this, IllegalHeaderNameException);
    this.x2n_1 = headerName;
    this.y2n_1 = position;
  }
  function IllegalHeaderValueException(headerValue, position) {
    var tmp = "Header value '" + headerValue + "' contains illegal character '" + toString(charCodeAt(headerValue, position)) + "'";
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(headerValue, position);
    var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
    IllegalArgumentException$IllegalArgumentException_init_$Init$(tmp + (' (code ' + (tmp$ret$0 & 255) + ')'), this);
    captureStack(this, IllegalHeaderValueException);
    this.z2n_1 = headerValue;
    this.a2o_1 = position;
  }
  var properties_initialized_HttpHeaders_kt_3d6wem;
  function _init_properties_HttpHeaders_kt__8vtb1o() {
    var state = properties_initialized_HttpHeaders_kt_3d6wem;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpHeaders_kt_3d6wem = 0;
    try {
      ILLEGAL_HEADER_NAME_CHARS = AsciiBitSet$Companion$instance.c2g(Char$rangeTo_impl_xoa3kz(Char$__init__impl__fq95zl(0), Char$__init__impl__fq95zl(32))).f2g(AsciiBitSet$Companion$instance.d2g('"(),/:;<=>?@[\\]{}'));
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpHeaders_kt_3d6wem = 2;
      staticInitializationFailure(reason);
    }
  }
  function contentType(_this__u8e3s4, type) {
    return _this__u8e3s4.b2o().e2b('Content-Type', type.toString());
  }
  function contentLength(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.b2o().qd('Content-Length');
    return tmp0_safe_receiver == null ? null : toLongOrNull(tmp0_safe_receiver);
  }
  function contentType_0(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.b2o().qd('Content-Type');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ContentType$Companion$getInstance().xn(tmp0_safe_receiver);
    }
    return tmp;
  }
  function charset_0(_this__u8e3s4) {
    var tmp0_safe_receiver = contentType_1(_this__u8e3s4);
    return tmp0_safe_receiver == null ? null : charset(tmp0_safe_receiver);
  }
  function contentType_1(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.b2o().qd('Content-Type');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ContentType$Companion$getInstance().xn(tmp0_safe_receiver);
    }
    return tmp;
  }
  function get_REQUESTS_WITHOUT_BODY() {
    _init_properties_HttpMethod_kt__cbus5z();
    return REQUESTS_WITHOUT_BODY;
  }
  var REQUESTS_WITHOUT_BODY;
  var HttpMethod$Companion$instance;
  function HttpMethod$Companion$getInstance() {
    HttpMethod$static_init();
    return HttpMethod$Companion$instance;
  }
  var HttpMethod$static_init_state;
  function HttpMethod$static_init() {
    var state = HttpMethod$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpMethod);
    }
    HttpMethod$static_init_state = 0;
    try {
      if (HttpMethod$Companion$instance == null)
        new HttpMethod$Companion();
    } catch ($p) {
      var reason = $p;
      HttpMethod$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpMethod$Companion() {
    HttpMethod$Companion$instance = this;
    this.c2o_1 = new HttpMethod('GET');
    this.d2o_1 = new HttpMethod('POST');
    this.e2o_1 = new HttpMethod('PUT');
    this.f2o_1 = new HttpMethod('PATCH');
    this.g2o_1 = new HttpMethod('DELETE');
    this.h2o_1 = new HttpMethod('HEAD');
    this.i2o_1 = new HttpMethod('OPTIONS');
    this.j2o_1 = new HttpMethod('TRACE');
    this.k2o_1 = new HttpMethod('QUERY');
    this.l2o_1 = listOf_0([this.c2o_1, this.d2o_1, this.e2o_1, this.f2o_1, this.g2o_1, this.h2o_1, this.i2o_1]);
  }
  function HttpMethod(value) {
    HttpMethod$Companion$getInstance();
    HttpMethod$static_init();
    this.m2o_1 = value;
  }
  protoOf(HttpMethod).toString = function () {
    return this.m2o_1;
  };
  protoOf(HttpMethod).hashCode = function () {
    return getStringHashCode(this.m2o_1);
  };
  protoOf(HttpMethod).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpMethod))
      return false;
    if (!(this.m2o_1 === other.m2o_1))
      return false;
    return true;
  };
  function get_supportsRequestBody(_this__u8e3s4) {
    _init_properties_HttpMethod_kt__cbus5z();
    return !get_REQUESTS_WITHOUT_BODY().j2(_this__u8e3s4);
  }
  var properties_initialized_HttpMethod_kt_ogor3f;
  function _init_properties_HttpMethod_kt__cbus5z() {
    var state = properties_initialized_HttpMethod_kt_ogor3f;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpMethod_kt_ogor3f = 0;
    try {
      REQUESTS_WITHOUT_BODY = setOf([HttpMethod$Companion$getInstance().c2o_1, HttpMethod$Companion$getInstance().h2o_1, HttpMethod$Companion$getInstance().i2o_1, HttpMethod$Companion$getInstance().j2o_1]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpMethod_kt_ogor3f = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpProtocolVersion$Companion$instance;
  function HttpProtocolVersion$Companion$getInstance() {
    HttpProtocolVersion$static_init();
    return HttpProtocolVersion$Companion$instance;
  }
  var HttpProtocolVersion$static_init_state;
  function HttpProtocolVersion$static_init() {
    var state = HttpProtocolVersion$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpProtocolVersion);
    }
    HttpProtocolVersion$static_init_state = 0;
    try {
      if (HttpProtocolVersion$Companion$instance == null)
        new HttpProtocolVersion$Companion();
    } catch ($p) {
      var reason = $p;
      HttpProtocolVersion$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpProtocolVersion$Companion() {
    HttpProtocolVersion$Companion$instance = this;
    this.n2o_1 = new HttpProtocolVersion('HTTP', 3, 0);
    this.o2o_1 = new HttpProtocolVersion('HTTP', 2, 0);
    this.p2o_1 = new HttpProtocolVersion('HTTP', 1, 1);
    this.q2o_1 = new HttpProtocolVersion('HTTP', 1, 0);
    this.r2o_1 = new HttpProtocolVersion('SPDY', 3, 0);
    this.s2o_1 = new HttpProtocolVersion('QUIC', 1, 0);
  }
  function HttpProtocolVersion(name, major, minor) {
    HttpProtocolVersion$Companion$getInstance();
    HttpProtocolVersion$static_init();
    this.t2o_1 = name;
    this.u2o_1 = major;
    this.v2o_1 = minor;
  }
  protoOf(HttpProtocolVersion).toString = function () {
    return this.t2o_1 + '/' + this.u2o_1 + '.' + this.v2o_1;
  };
  protoOf(HttpProtocolVersion).hashCode = function () {
    var result = getStringHashCode(this.t2o_1);
    result = imul(result, 31) + this.u2o_1 | 0;
    result = imul(result, 31) + this.v2o_1 | 0;
    return result;
  };
  protoOf(HttpProtocolVersion).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpProtocolVersion))
      return false;
    if (!(this.t2o_1 === other.t2o_1))
      return false;
    if (!(this.u2o_1 === other.u2o_1))
      return false;
    if (!(this.v2o_1 === other.v2o_1))
      return false;
    return true;
  };
  var HttpStatusCode$Companion$instance;
  function HttpStatusCode$Companion$getInstance() {
    HttpStatusCode$static_init();
    return HttpStatusCode$Companion$instance;
  }
  var HttpStatusCode$static_init_state;
  function HttpStatusCode$static_init() {
    var state = HttpStatusCode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpStatusCode);
    }
    HttpStatusCode$static_init_state = 0;
    try {
      if (HttpStatusCode$Companion$instance == null)
        new HttpStatusCode$Companion();
    } catch ($p) {
      var reason = $p;
      HttpStatusCode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpStatusCode$Companion() {
    HttpStatusCode$Companion$instance = this;
    this.w2o_1 = new HttpStatusCode(100, 'Continue');
    this.x2o_1 = new HttpStatusCode(101, 'Switching Protocols');
    this.y2o_1 = new HttpStatusCode(102, 'Processing');
    this.z2o_1 = new HttpStatusCode(200, 'OK');
    this.a2p_1 = new HttpStatusCode(201, 'Created');
    this.b2p_1 = new HttpStatusCode(202, 'Accepted');
    this.c2p_1 = new HttpStatusCode(203, 'Non-Authoritative Information');
    this.d2p_1 = new HttpStatusCode(204, 'No Content');
    this.e2p_1 = new HttpStatusCode(205, 'Reset Content');
    this.f2p_1 = new HttpStatusCode(206, 'Partial Content');
    this.g2p_1 = new HttpStatusCode(207, 'Multi-Status');
    this.h2p_1 = new HttpStatusCode(300, 'Multiple Choices');
    this.i2p_1 = new HttpStatusCode(301, 'Moved Permanently');
    this.j2p_1 = new HttpStatusCode(302, 'Found');
    this.k2p_1 = new HttpStatusCode(303, 'See Other');
    this.l2p_1 = new HttpStatusCode(304, 'Not Modified');
    this.m2p_1 = new HttpStatusCode(305, 'Use Proxy');
    this.n2p_1 = new HttpStatusCode(306, 'Switch Proxy');
    this.o2p_1 = new HttpStatusCode(307, 'Temporary Redirect');
    this.p2p_1 = new HttpStatusCode(308, 'Permanent Redirect');
    this.q2p_1 = new HttpStatusCode(400, 'Bad Request');
    this.r2p_1 = new HttpStatusCode(401, 'Unauthorized');
    this.s2p_1 = new HttpStatusCode(402, 'Payment Required');
    this.t2p_1 = new HttpStatusCode(403, 'Forbidden');
    this.u2p_1 = new HttpStatusCode(404, 'Not Found');
    this.v2p_1 = new HttpStatusCode(405, 'Method Not Allowed');
    this.w2p_1 = new HttpStatusCode(406, 'Not Acceptable');
    this.x2p_1 = new HttpStatusCode(407, 'Proxy Authentication Required');
    this.y2p_1 = new HttpStatusCode(408, 'Request Timeout');
    this.z2p_1 = new HttpStatusCode(409, 'Conflict');
    this.a2q_1 = new HttpStatusCode(410, 'Gone');
    this.b2q_1 = new HttpStatusCode(411, 'Length Required');
    this.c2q_1 = new HttpStatusCode(412, 'Precondition Failed');
    this.d2q_1 = new HttpStatusCode(413, 'Payload Too Large');
    this.e2q_1 = new HttpStatusCode(414, 'Request-URI Too Long');
    this.f2q_1 = new HttpStatusCode(415, 'Unsupported Media Type');
    this.g2q_1 = new HttpStatusCode(416, 'Requested Range Not Satisfiable');
    this.h2q_1 = new HttpStatusCode(417, 'Expectation Failed');
    this.i2q_1 = new HttpStatusCode(422, 'Unprocessable Entity');
    this.j2q_1 = new HttpStatusCode(423, 'Locked');
    this.k2q_1 = new HttpStatusCode(424, 'Failed Dependency');
    this.l2q_1 = new HttpStatusCode(425, 'Too Early');
    this.m2q_1 = new HttpStatusCode(426, 'Upgrade Required');
    this.n2q_1 = new HttpStatusCode(428, 'Precondition Required');
    this.o2q_1 = new HttpStatusCode(429, 'Too Many Requests');
    this.p2q_1 = new HttpStatusCode(431, 'Request Header Fields Too Large');
    this.q2q_1 = new HttpStatusCode(500, 'Internal Server Error');
    this.r2q_1 = new HttpStatusCode(501, 'Not Implemented');
    this.s2q_1 = new HttpStatusCode(502, 'Bad Gateway');
    this.t2q_1 = new HttpStatusCode(503, 'Service Unavailable');
    this.u2q_1 = new HttpStatusCode(504, 'Gateway Timeout');
    this.v2q_1 = new HttpStatusCode(505, 'HTTP Version Not Supported');
    this.w2q_1 = new HttpStatusCode(506, 'Variant Also Negotiates');
    this.x2q_1 = new HttpStatusCode(507, 'Insufficient Storage');
    this.y2q_1 = allStatusCodes();
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = this.y2q_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp$ret$2 = element.a2r_1;
      destination.z2(tmp$ret$2, element);
    }
    this.z2q_1 = destination;
  }
  function HttpStatusCode(value, description) {
    HttpStatusCode$Companion$getInstance();
    HttpStatusCode$static_init();
    this.a2r_1 = value;
    this.b2r_1 = description;
  }
  protoOf(HttpStatusCode).toString = function () {
    return '' + this.a2r_1 + ' ' + this.b2r_1;
  };
  protoOf(HttpStatusCode).equals = function (other) {
    var tmp;
    if (other instanceof HttpStatusCode) {
      tmp = other.a2r_1 === this.a2r_1;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(HttpStatusCode).hashCode = function () {
    return this.a2r_1;
  };
  protoOf(HttpStatusCode).c2r = function (other) {
    return this.a2r_1 - other.a2r_1 | 0;
  };
  protoOf(HttpStatusCode).d = function (other) {
    var tmp = ensureNotNull(other);
    return this.c2r(tmp instanceof HttpStatusCode ? tmp : THROW_CCE());
  };
  function allStatusCodes() {
    return listOf_0([HttpStatusCode$Companion$getInstance().w2o_1, HttpStatusCode$Companion$getInstance().x2o_1, HttpStatusCode$Companion$getInstance().y2o_1, HttpStatusCode$Companion$getInstance().z2o_1, HttpStatusCode$Companion$getInstance().a2p_1, HttpStatusCode$Companion$getInstance().b2p_1, HttpStatusCode$Companion$getInstance().c2p_1, HttpStatusCode$Companion$getInstance().d2p_1, HttpStatusCode$Companion$getInstance().e2p_1, HttpStatusCode$Companion$getInstance().f2p_1, HttpStatusCode$Companion$getInstance().g2p_1, HttpStatusCode$Companion$getInstance().h2p_1, HttpStatusCode$Companion$getInstance().i2p_1, HttpStatusCode$Companion$getInstance().j2p_1, HttpStatusCode$Companion$getInstance().k2p_1, HttpStatusCode$Companion$getInstance().l2p_1, HttpStatusCode$Companion$getInstance().m2p_1, HttpStatusCode$Companion$getInstance().n2p_1, HttpStatusCode$Companion$getInstance().o2p_1, HttpStatusCode$Companion$getInstance().p2p_1, HttpStatusCode$Companion$getInstance().q2p_1, HttpStatusCode$Companion$getInstance().r2p_1, HttpStatusCode$Companion$getInstance().s2p_1, HttpStatusCode$Companion$getInstance().t2p_1, HttpStatusCode$Companion$getInstance().u2p_1, HttpStatusCode$Companion$getInstance().v2p_1, HttpStatusCode$Companion$getInstance().w2p_1, HttpStatusCode$Companion$getInstance().x2p_1, HttpStatusCode$Companion$getInstance().y2p_1, HttpStatusCode$Companion$getInstance().z2p_1, HttpStatusCode$Companion$getInstance().a2q_1, HttpStatusCode$Companion$getInstance().b2q_1, HttpStatusCode$Companion$getInstance().c2q_1, HttpStatusCode$Companion$getInstance().n2q_1, HttpStatusCode$Companion$getInstance().d2q_1, HttpStatusCode$Companion$getInstance().e2q_1, HttpStatusCode$Companion$getInstance().f2q_1, HttpStatusCode$Companion$getInstance().g2q_1, HttpStatusCode$Companion$getInstance().h2q_1, HttpStatusCode$Companion$getInstance().i2q_1, HttpStatusCode$Companion$getInstance().j2q_1, HttpStatusCode$Companion$getInstance().k2q_1, HttpStatusCode$Companion$getInstance().l2q_1, HttpStatusCode$Companion$getInstance().m2q_1, HttpStatusCode$Companion$getInstance().o2q_1, HttpStatusCode$Companion$getInstance().p2q_1, HttpStatusCode$Companion$getInstance().q2q_1, HttpStatusCode$Companion$getInstance().r2q_1, HttpStatusCode$Companion$getInstance().s2q_1, HttpStatusCode$Companion$getInstance().t2q_1, HttpStatusCode$Companion$getInstance().u2q_1, HttpStatusCode$Companion$getInstance().v2q_1, HttpStatusCode$Companion$getInstance().w2q_1, HttpStatusCode$Companion$getInstance().x2q_1]);
  }
  function formUrlEncode(_this__u8e3s4) {
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = _this__u8e3s4.w2a();
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.map' call
      var this_0 = element.n1();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_0 = this_0.t();
      while (_iterator__ex2g4s_0.u()) {
        var item = _iterator__ex2g4s_0.v();
        var tmp$ret$5 = to(element.m1(), item);
        destination_0.c1(tmp$ret$5);
      }
      var list = destination_0;
      addAll(destination, list);
    }
    return formUrlEncode_0(destination);
  }
  function formUrlEncode_0(_this__u8e3s4) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    formUrlEncodeTo(_this__u8e3s4, this_0);
    return this_0.toString();
  }
  function formUrlEncodeTo(_this__u8e3s4, out) {
    joinTo(_this__u8e3s4, out, '&', VOID, VOID, VOID, VOID, formUrlEncodeTo$lambda);
  }
  function formUrlEncodeTo$lambda(it) {
    var key = encodeURLParameter(it.dg_1, true);
    var tmp;
    if (it.eg_1 == null) {
      tmp = key;
    } else {
      var value = encodeURLParameterValue(toString_1(it.eg_1));
      tmp = key + '=' + value;
    }
    return tmp;
  }
  var properties_initialized_IpParser_kt_4lpsd4;
  var properties_initialized_Mimes_kt_17yhjj;
  var Parameters$Companion$instance;
  function Parameters$Companion$getInstance() {
    Parameters$static_init();
    return Parameters$Companion$instance;
  }
  var Parameters$static_init_state;
  function Parameters$static_init() {
    var state = Parameters$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Parameters);
    }
    Parameters$static_init_state = 0;
    try {
      StringValues$static_init();
      if (Parameters$Companion$instance == null)
        new Parameters$Companion();
    } catch ($p) {
      var reason = $p;
      Parameters$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Parameters$Companion() {
    Parameters$Companion$instance = this;
    this.d2r_1 = EmptyParameters$getInstance();
  }
  function Parameters() {
  }
  var EmptyParameters$static_init_state;
  function EmptyParameters$static_init() {
    var state = EmptyParameters$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(EmptyParameters);
    }
    EmptyParameters$static_init_state = 0;
    try {
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      EmptyParameters$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var EmptyParameters$instance;
  function EmptyParameters$getInstance() {
    EmptyParameters$static_init();
    if (EmptyParameters$instance == null)
      new EmptyParameters();
    return EmptyParameters$instance;
  }
  function EmptyParameters() {
    EmptyParameters$instance = this;
    EmptyParameters$static_init();
  }
  protoOf(EmptyParameters).b2b = function () {
    return true;
  };
  protoOf(EmptyParameters).c2b = function (name) {
    return null;
  };
  protoOf(EmptyParameters).d2b = function () {
    return emptySet();
  };
  protoOf(EmptyParameters).w2a = function () {
    return emptySet();
  };
  protoOf(EmptyParameters).r = function () {
    return true;
  };
  protoOf(EmptyParameters).toString = function () {
    return 'Parameters ' + toString_0(this.w2a());
  };
  protoOf(EmptyParameters).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Parameters)) {
      tmp = other.r();
    } else {
      tmp = false;
    }
    return tmp;
  };
  function ParametersBuilder(size) {
    size = size === VOID ? 8 : size;
    return new ParametersBuilderImpl(size);
  }
  function ParametersBuilderImpl(size) {
    size = size === VOID ? 8 : size;
    StringValuesBuilderImpl.call(this, true, size);
  }
  protoOf(ParametersBuilderImpl).t2j = function () {
    return new ParametersImpl(this.z2a_1);
  };
  var ParametersImpl$static_init_state;
  function ParametersImpl$static_init() {
    var state = ParametersImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ParametersImpl);
    }
    ParametersImpl$static_init_state = 0;
    try {
      StringValuesImpl$static_init();
      StringValues$static_init();
    } catch ($p) {
      var reason = $p;
      ParametersImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ParametersImpl(values) {
    values = values === VOID ? emptyMap() : values;
    ParametersImpl$static_init();
    StringValuesImpl.call(this, true, values);
  }
  protoOf(ParametersImpl).toString = function () {
    return 'Parameters ' + toString_0(this.w2a());
  };
  function parseQueryString(query, startIndex, limit, decode) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    limit = limit === VOID ? 1000 : limit;
    decode = decode === VOID ? true : decode;
    var tmp;
    if (startIndex > get_lastIndex(query)) {
      tmp = Parameters$Companion$getInstance().d2r_1;
    } else {
      // Inline function 'io.ktor.http.Parameters$Companion.build' call
      Parameters$Companion$getInstance();
      // Inline function 'kotlin.apply' call
      var this_0 = ParametersBuilder();
      parse(this_0, query, startIndex, limit, decode);
      tmp = this_0.t2j();
    }
    return tmp;
  }
  function parse(_this__u8e3s4, query, startIndex, limit, decode) {
    var count = 0;
    var nameIndex = startIndex;
    var equalIndex = -1;
    var inductionVariable = startIndex;
    var last = get_lastIndex(query);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (count === limit) {
          return Unit$instance;
        }
        var tmp0_subject = charCodeAt(query, index);
        if (tmp0_subject === Char$__init__impl__fq95zl(38)) {
          appendParam(_this__u8e3s4, query, nameIndex, equalIndex, index, decode);
          nameIndex = index + 1 | 0;
          equalIndex = -1;
          count = count + 1 | 0;
        } else if (tmp0_subject === Char$__init__impl__fq95zl(61)) {
          if (equalIndex === -1) {
            equalIndex = index;
          }
        }
      }
       while (!(index === last));
    if (count === limit) {
      return Unit$instance;
    }
    appendParam(_this__u8e3s4, query, nameIndex, equalIndex, query.length, decode);
  }
  function appendParam(_this__u8e3s4, query, nameIndex, equalIndex, endIndex, decode) {
    if (equalIndex === -1) {
      var spaceNameIndex = trimStart(nameIndex, endIndex, query);
      var spaceEndIndex = trimEnd(spaceNameIndex, endIndex, query);
      if (spaceEndIndex > spaceNameIndex) {
        var name = decode ? decodeURLQueryComponent(query, spaceNameIndex, spaceEndIndex) : substring(query, spaceNameIndex, spaceEndIndex);
        _this__u8e3s4.x2a(name, emptyList());
      }
      return Unit$instance;
    }
    var spaceNameIndex_0 = trimStart(nameIndex, equalIndex, query);
    var spaceEqualIndex = trimEnd(spaceNameIndex_0, equalIndex, query);
    if (spaceEqualIndex > spaceNameIndex_0) {
      var name_0 = decode ? decodeURLQueryComponent(query, spaceNameIndex_0, spaceEqualIndex) : substring(query, spaceNameIndex_0, spaceEqualIndex);
      var spaceValueIndex = trimStart(equalIndex + 1 | 0, endIndex, query);
      var spaceEndIndex_0 = trimEnd(spaceValueIndex, endIndex, query);
      var value = decode ? decodeURLQueryComponent(query, spaceValueIndex, spaceEndIndex_0, true) : substring(query, spaceValueIndex, spaceEndIndex_0);
      _this__u8e3s4.g2b(name_0, value);
    }
  }
  function trimStart(start, end, query) {
    var spaceIndex = start;
    while (spaceIndex < end && isWhitespace(charSequenceGet(query, spaceIndex))) {
      spaceIndex = spaceIndex + 1 | 0;
    }
    return spaceIndex;
  }
  function trimEnd(start, end, text) {
    var spaceIndex = end;
    while (spaceIndex > start && isWhitespace(charSequenceGet(text, spaceIndex - 1 | 0))) {
      spaceIndex = spaceIndex - 1 | 0;
    }
    return spaceIndex;
  }
  var URLBuilder$Companion$instance;
  function URLBuilder$Companion$getInstance() {
    URLBuilder$static_init();
    return URLBuilder$Companion$instance;
  }
  var URLBuilder$static_init_state;
  function URLBuilder$static_init() {
    var state = URLBuilder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(URLBuilder);
    }
    URLBuilder$static_init_state = 0;
    try {
      if (URLBuilder$Companion$instance == null)
        new URLBuilder$Companion();
    } catch ($p) {
      var reason = $p;
      URLBuilder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function URLBuilder$applyOrigin($this) {
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = $this.g2r_1;
    if (charSequenceLength(this_0) > 0) {
      tmp = true;
    } else {
      tmp = $this.s2r().q2r_1 === 'file';
    }
    if (tmp)
      return Unit$instance;
    $this.g2r_1 = URLBuilder$Companion$getInstance().m2s_1.t2r_1;
    if ($this.j2r_1 == null)
      $this.j2r_1 = URLBuilder$Companion$getInstance().m2s_1.e2s_1;
    if ($this.i2r_1 === 0) {
      $this.o2s(URLBuilder$Companion$getInstance().m2s_1.u2r_1);
    }
  }
  function URLBuilder$Companion() {
    URLBuilder$Companion$instance = this;
    this.m2s_1 = Url(get_origin(this));
    this.n2s_1 = 256;
  }
  function URLBuilder(protocol, host, port, user, password, pathSegments, parameters, fragment, trailingQuery) {
    URLBuilder$Companion$getInstance();
    protocol = protocol === VOID ? null : protocol;
    host = host === VOID ? '' : host;
    port = port === VOID ? 0 : port;
    user = user === VOID ? null : user;
    password = password === VOID ? null : password;
    pathSegments = pathSegments === VOID ? emptyList() : pathSegments;
    parameters = parameters === VOID ? Parameters$Companion$getInstance().d2r_1 : parameters;
    fragment = fragment === VOID ? '' : fragment;
    trailingQuery = trailingQuery === VOID ? false : trailingQuery;
    URLBuilder$static_init();
    this.g2r_1 = host;
    this.h2r_1 = trailingQuery;
    this.i2r_1 = port;
    this.j2r_1 = protocol;
    this.k2r_1 = user == null ? null : encodeURLParameter(user);
    this.l2r_1 = password == null ? null : encodeURLParameter(password);
    this.m2r_1 = encodeURLQueryComponent(fragment);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(pathSegments, 10));
    var _iterator__ex2g4s = pathSegments.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = encodeURLPathPart(item);
      destination.c1(tmp$ret$2);
    }
    this.n2r_1 = destination;
    this.o2r_1 = encodeParameters(parameters);
    this.p2r_1 = new UrlDecodedParametersBuilder(this.o2r_1);
  }
  protoOf(URLBuilder).o2s = function (value) {
    // Inline function 'kotlin.require' call
    if (!(0 <= value ? value <= 65535 : false)) {
      var message = 'Port must be between 0 and 65535, or ' + 0 + ' if not set. Provided: ' + value;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
    this.i2r_1 = value;
  };
  protoOf(URLBuilder).p2s = function (value) {
    this.j2r_1 = value;
  };
  protoOf(URLBuilder).s2r = function () {
    var tmp0_elvis_lhs = this.j2r_1;
    return tmp0_elvis_lhs == null ? URLProtocol$Companion$getInstance().q2s_1 : tmp0_elvis_lhs;
  };
  protoOf(URLBuilder).w2s = function (value) {
    this.k2r_1 = value == null ? null : encodeURLParameter(value);
  };
  protoOf(URLBuilder).x2s = function () {
    var tmp0_safe_receiver = this.k2r_1;
    return tmp0_safe_receiver == null ? null : decodeURLPart(tmp0_safe_receiver);
  };
  protoOf(URLBuilder).y2s = function () {
    var tmp0_safe_receiver = this.l2r_1;
    return tmp0_safe_receiver == null ? null : decodeURLPart(tmp0_safe_receiver);
  };
  protoOf(URLBuilder).z2s = function () {
    return decodeURLQueryComponent(this.m2r_1);
  };
  protoOf(URLBuilder).a2t = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.n2r_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = decodeURLPart(item);
      destination.c1(tmp$ret$2);
    }
    return destination;
  };
  protoOf(URLBuilder).b2t = function (value) {
    this.o2r_1 = value;
    this.p2r_1 = new UrlDecodedParametersBuilder(value);
  };
  protoOf(URLBuilder).c2t = function () {
    URLBuilder$applyOrigin(this);
    return appendTo(this, StringBuilder$StringBuilder_init_$Create$(256)).toString();
  };
  protoOf(URLBuilder).toString = function () {
    return appendTo(this, StringBuilder$StringBuilder_init_$Create$(256)).toString();
  };
  protoOf(URLBuilder).t2j = function () {
    URLBuilder$applyOrigin(this);
    return new Url_0(this.j2r_1, this.g2r_1, this.i2r_1, this.a2t(), this.p2r_1.t2j(), this.z2s(), this.x2s(), this.y2s(), this.h2r_1, this.c2t());
  };
  function set_encodedPath(_this__u8e3s4, value) {
    _this__u8e3s4.n2r_1 = isBlank(value) ? emptyList() : value === '/' ? get_ROOT_PATH() : toMutableList(split(value, charArrayOf([Char$__init__impl__fq95zl(47)])));
  }
  function get_encodedPath(_this__u8e3s4) {
    return joinPath(_this__u8e3s4.n2r_1);
  }
  function get_authority(_this__u8e3s4) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    this_0.q(get_encodedUserAndPassword(_this__u8e3s4));
    this_0.q(_this__u8e3s4.g2r_1);
    if (!(_this__u8e3s4.i2r_1 === 0) && !(_this__u8e3s4.i2r_1 === _this__u8e3s4.s2r().r2r_1)) {
      this_0.q(':');
      this_0.q(_this__u8e3s4.i2r_1.toString());
    }
    return this_0.toString();
  }
  function set(_this__u8e3s4, scheme, host, port, path, block) {
    scheme = scheme === VOID ? null : scheme;
    host = host === VOID ? null : host;
    port = port === VOID ? null : port;
    path = path === VOID ? null : path;
    var tmp;
    if (block === VOID) {
      tmp = set$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    if (!(scheme == null)) {
      _this__u8e3s4.p2s(URLProtocol$Companion$getInstance().d2t(scheme));
    }
    if (!(host == null))
      _this__u8e3s4.g2r_1 = host;
    if (!(port == null)) {
      _this__u8e3s4.o2s(port);
    }
    if (!(path == null)) {
      set_encodedPath(_this__u8e3s4, path);
    }
    block(_this__u8e3s4);
  }
  function appendTo(_this__u8e3s4, out) {
    out.b1(_this__u8e3s4.s2r().q2r_1);
    switch (_this__u8e3s4.s2r().q2r_1) {
      case 'file':
        appendFile(out, _this__u8e3s4.g2r_1, get_encodedPath(_this__u8e3s4));
        appendUrlFullPath(out, '', _this__u8e3s4.o2r_1, _this__u8e3s4.h2r_1);
        break;
      case 'mailto':
        appendMailto(out, get_encodedUserAndPassword(_this__u8e3s4), _this__u8e3s4.g2r_1);
        return out;
      case 'about':
        appendPayload(out, _this__u8e3s4.g2r_1);
        return out;
      case 'tel':
        appendPayload(out, _this__u8e3s4.g2r_1);
        return out;
      case 'data':
        appendPayload(out, _this__u8e3s4.g2r_1);
        return out;
      default:
        out.b1('://');
        out.b1(get_authority(_this__u8e3s4));
        appendUrlFullPath(out, get_encodedPath(_this__u8e3s4), _this__u8e3s4.o2r_1, _this__u8e3s4.h2r_1);
        break;
    }
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = _this__u8e3s4.m2r_1;
    if (charSequenceLength(this_0) > 0) {
      out.s(Char$__init__impl__fq95zl(35));
      out.b1(_this__u8e3s4.m2r_1);
    }
    return out;
  }
  function joinPath(_this__u8e3s4) {
    if (_this__u8e3s4.r())
      return '';
    if (_this__u8e3s4.d1() === 1) {
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = first_0(_this__u8e3s4);
      if (charSequenceLength(this_0) === 0)
        return '/';
      return first_0(_this__u8e3s4);
    }
    return joinToString(_this__u8e3s4, '/');
  }
  function get_encodedUserAndPassword(_this__u8e3s4) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    appendUserAndPassword(this_0, _this__u8e3s4.k2r_1, _this__u8e3s4.l2r_1);
    return this_0.toString();
  }
  function appendFile(_this__u8e3s4, host, encodedPath) {
    _this__u8e3s4.b1('://');
    _this__u8e3s4.b1(host);
    if (!startsWith_0(encodedPath, Char$__init__impl__fq95zl(47))) {
      _this__u8e3s4.s(Char$__init__impl__fq95zl(47));
    }
    _this__u8e3s4.b1(encodedPath);
  }
  function appendMailto(_this__u8e3s4, encodedUser, host) {
    _this__u8e3s4.b1(':');
    _this__u8e3s4.b1(encodedUser);
    _this__u8e3s4.b1(host);
  }
  function appendPayload(_this__u8e3s4, host) {
    _this__u8e3s4.b1(':');
    _this__u8e3s4.b1(host);
  }
  function set$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function get_ROOT_PATH() {
    _init_properties_URLParser_kt__sf11to();
    return ROOT_PATH;
  }
  var ROOT_PATH;
  function takeFrom(_this__u8e3s4, urlString) {
    _init_properties_URLParser_kt__sf11to();
    if (isBlank(urlString))
      return _this__u8e3s4;
    var tmp;
    try {
      tmp = takeFromUnsafe(_this__u8e3s4, urlString);
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        throw new URLParserException(urlString, cause);
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  function takeFromUnsafe(_this__u8e3s4, urlString) {
    _init_properties_URLParser_kt__sf11to();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.indexOfFirst' call
      var inductionVariable = 0;
      var last = charSequenceLength(urlString) - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = charSequenceGet(urlString, index);
          if (!isWhitespace(it)) {
            tmp$ret$0 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$0 = -1;
    }
    var startIndex = tmp$ret$0;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.text.indexOfLast' call
      var inductionVariable_0 = charSequenceLength(urlString) - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          var it_0 = charSequenceGet(urlString, index_0);
          if (!isWhitespace(it_0)) {
            tmp$ret$2 = index_0;
            break $l$block_0;
          }
        }
         while (0 <= inductionVariable_0);
      tmp$ret$2 = -1;
    }
    var endIndex = tmp$ret$2 + 1 | 0;
    var schemeLength = findScheme(urlString, startIndex, endIndex);
    if (schemeLength > 0) {
      var scheme = substring(urlString, startIndex, startIndex + schemeLength | 0);
      _this__u8e3s4.p2s(URLProtocol$Companion$getInstance().d2t(scheme));
      startIndex = startIndex + (schemeLength + 1 | 0) | 0;
    }
    if (_this__u8e3s4.s2r().q2r_1 === 'data') {
      _this__u8e3s4.g2r_1 = substring(urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    var slashCount = count(urlString, startIndex, endIndex, Char$__init__impl__fq95zl(47));
    startIndex = startIndex + slashCount | 0;
    if (_this__u8e3s4.s2r().q2r_1 === 'file') {
      parseFile(_this__u8e3s4, urlString, startIndex, endIndex, slashCount);
      return _this__u8e3s4;
    }
    if (_this__u8e3s4.s2r().q2r_1 === 'mailto') {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(slashCount === 0)) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
      }
      parseMailto(_this__u8e3s4, urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    if (_this__u8e3s4.s2r().q2r_1 === 'about') {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(slashCount === 0)) {
        var message_0 = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message_0));
      }
      _this__u8e3s4.g2r_1 = substring(urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    if (_this__u8e3s4.s2r().q2r_1 === 'tel') {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(slashCount === 0)) {
        var message_1 = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message_1));
      }
      _this__u8e3s4.g2r_1 = substring(urlString, startIndex, endIndex);
      return _this__u8e3s4;
    }
    if (slashCount >= 2) {
      loop: while (true) {
        // Inline function 'kotlin.takeIf' call
        var this_0 = indexOfAny(urlString, toCharArray('@/\\?#'), startIndex);
        var tmp;
        if (this_0 > 0) {
          tmp = this_0;
        } else {
          tmp = null;
        }
        var tmp0_elvis_lhs = tmp;
        var delimiter = tmp0_elvis_lhs == null ? endIndex : tmp0_elvis_lhs;
        if (delimiter < endIndex && charCodeAt(urlString, delimiter) === Char$__init__impl__fq95zl(64)) {
          var passwordIndex = indexOfColonInHostPort(urlString, startIndex, delimiter);
          if (!(passwordIndex === -1)) {
            _this__u8e3s4.k2r_1 = substring(urlString, startIndex, passwordIndex);
            _this__u8e3s4.l2r_1 = substring(urlString, passwordIndex + 1 | 0, delimiter);
          } else {
            _this__u8e3s4.k2r_1 = substring(urlString, startIndex, delimiter);
          }
          startIndex = delimiter + 1 | 0;
        } else {
          fillHost(_this__u8e3s4, urlString, startIndex, delimiter);
          startIndex = delimiter;
          break loop;
        }
      }
    }
    if (startIndex >= endIndex) {
      _this__u8e3s4.n2r_1 = charCodeAt(urlString, endIndex - 1 | 0) === Char$__init__impl__fq95zl(47) ? get_ROOT_PATH() : emptyList();
      return _this__u8e3s4;
    }
    // Inline function 'kotlin.takeIf' call
    var this_1 = indexOfAny(urlString, toCharArray('?#'), startIndex);
    var tmp_0;
    if (this_1 >= 0) {
      tmp_0 = this_1;
    } else {
      tmp_0 = null;
    }
    var tmp1_elvis_lhs = tmp_0;
    var pathEnd = tmp1_elvis_lhs == null ? endIndex : tmp1_elvis_lhs;
    if (pathEnd > startIndex) {
      var tmp_1;
      if (slashCount === 0) {
        tmp_1 = dropLast(_this__u8e3s4.n2r_1, 1);
      } else {
        tmp_1 = emptyList();
      }
      _this__u8e3s4.n2r_1 = tmp_1;
      var encodedPath = encodeURLPath(substring(urlString, startIndex, pathEnd), VOID, false);
      var tmp_2;
      var tmp_3;
      if (_this__u8e3s4.n2r_1.d1() === 1) {
        // Inline function 'kotlin.text.isEmpty' call
        var this_2 = first_0(_this__u8e3s4.n2r_1);
        tmp_3 = charSequenceLength(this_2) === 0;
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp_2 = emptyList();
      } else {
        tmp_2 = _this__u8e3s4.n2r_1;
      }
      var basePath = tmp_2;
      var encodedChunks = encodedPath === '/' ? get_ROOT_PATH() : split(encodedPath, charArrayOf([Char$__init__impl__fq95zl(47)]));
      var relativePath = plus_0(slashCount === 1 ? get_ROOT_PATH() : emptyList(), encodedChunks);
      _this__u8e3s4.n2r_1 = plus_0(basePath, relativePath);
      startIndex = pathEnd;
    } else if (slashCount === 0 && _this__u8e3s4.n2r_1.r() && charCodeAt(urlString, startIndex) === Char$__init__impl__fq95zl(63)) {
      _this__u8e3s4.n2r_1 = get_ROOT_PATH();
    } else if (slashCount > 0) {
      _this__u8e3s4.n2r_1 = emptyList();
    }
    if (startIndex < endIndex && charCodeAt(urlString, startIndex) === Char$__init__impl__fq95zl(63)) {
      startIndex = parseQuery(_this__u8e3s4, urlString, startIndex, endIndex);
    }
    parseFragment(_this__u8e3s4, urlString, startIndex, endIndex);
    return _this__u8e3s4;
  }
  function URLParserException(urlString, cause) {
    IllegalStateException$IllegalStateException_init_$Init$('Fail to parse url: ' + urlString, cause, this);
    captureStack(this, URLParserException);
  }
  function findScheme(urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    var current = startIndex;
    var incorrectSchemePosition = -1;
    var firstChar = charCodeAt(urlString, current);
    if (!(Char$__init__impl__fq95zl(97) <= firstChar ? firstChar <= Char$__init__impl__fq95zl(122) : false) && !(Char$__init__impl__fq95zl(65) <= firstChar ? firstChar <= Char$__init__impl__fq95zl(90) : false)) {
      incorrectSchemePosition = current;
    }
    while (current < endIndex) {
      var char = charCodeAt(urlString, current);
      if (char === Char$__init__impl__fq95zl(58)) {
        if (!(incorrectSchemePosition === -1)) {
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Illegal character in scheme at position ' + incorrectSchemePosition);
        }
        return current - startIndex | 0;
      }
      if (char === Char$__init__impl__fq95zl(47) || char === Char$__init__impl__fq95zl(63) || char === Char$__init__impl__fq95zl(35))
        return -1;
      if (incorrectSchemePosition === -1 && !(Char$__init__impl__fq95zl(97) <= char ? char <= Char$__init__impl__fq95zl(122) : false) && !(Char$__init__impl__fq95zl(65) <= char ? char <= Char$__init__impl__fq95zl(90) : false) && !(Char$__init__impl__fq95zl(48) <= char ? char <= Char$__init__impl__fq95zl(57) : false) && !(char === Char$__init__impl__fq95zl(46)) && !(char === Char$__init__impl__fq95zl(43)) && !(char === Char$__init__impl__fq95zl(45))) {
        incorrectSchemePosition = current;
      }
      current = current + 1 | 0;
    }
    return -1;
  }
  function count(urlString, startIndex, endIndex, char) {
    _init_properties_URLParser_kt__sf11to();
    var result = 0;
    while ((startIndex + result | 0) < endIndex && !!(charCodeAt(urlString, startIndex + result | 0) === char)) {
      result = result + 1 | 0;
    }
    return result;
  }
  function parseFile(_this__u8e3s4, urlString, startIndex, endIndex, slashCount) {
    _init_properties_URLParser_kt__sf11to();
    switch (slashCount) {
      case 1:
        _this__u8e3s4.g2r_1 = '';
        var tmp = startIndex;
        break;
      case 2:
        // Inline function 'kotlin.takeIf' call

        var this_0 = indexOfAny(urlString, toCharArray('/?#'), startIndex);
        var tmp_0;
        if (startIndex <= this_0 ? this_0 < endIndex : false) {
          tmp_0 = this_0;
        } else {
          tmp_0 = null;
        }

        var tmp1_elvis_lhs = tmp_0;
        var hostEnd = tmp1_elvis_lhs == null ? endIndex : tmp1_elvis_lhs;
        _this__u8e3s4.g2r_1 = substring(urlString, startIndex, hostEnd);
        tmp = hostEnd;
        break;
      case 3:
        _this__u8e3s4.g2r_1 = '';
        tmp = startIndex;
        break;
      default:
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Invalid file url: ' + urlString);
    }
    var pathStart = tmp;
    // Inline function 'kotlin.takeIf' call
    var this_1 = indexOfAny(urlString, toCharArray('?#'), pathStart);
    var tmp_1;
    if (this_1 >= 0) {
      tmp_1 = this_1;
    } else {
      tmp_1 = null;
    }
    var tmp2_elvis_lhs = tmp_1;
    var pathEnd = tmp2_elvis_lhs == null ? endIndex : tmp2_elvis_lhs;
    var path = encodeURLPath(substring(urlString, pathStart, pathEnd), VOID, false);
    set_encodedPath(_this__u8e3s4, slashCount === 3 ? '/' + path : path);
    var nextPartStart = pathEnd;
    if (nextPartStart < endIndex && charCodeAt(urlString, nextPartStart) === Char$__init__impl__fq95zl(63)) {
      nextPartStart = parseQuery(_this__u8e3s4, urlString, nextPartStart, endIndex);
    }
    parseFragment(_this__u8e3s4, urlString, nextPartStart, endIndex);
  }
  function parseMailto(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    var delimiter = indexOf_0(urlString, '@', startIndex);
    if (delimiter === -1) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Invalid mailto url: ' + urlString + ", it should contain '@'.");
    }
    _this__u8e3s4.w2s(decodeURLPart(substring(urlString, startIndex, delimiter)));
    _this__u8e3s4.g2r_1 = substring(urlString, delimiter + 1 | 0, endIndex);
  }
  function indexOfColonInHostPort(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    var skip = false;
    var inductionVariable = startIndex;
    if (inductionVariable < endIndex)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_subject = charCodeAt(_this__u8e3s4, index);
        if (tmp0_subject === Char$__init__impl__fq95zl(91))
          skip = true;
        else if (tmp0_subject === Char$__init__impl__fq95zl(93))
          skip = false;
        else if (tmp0_subject === Char$__init__impl__fq95zl(58))
          if (!skip)
            return index;
      }
       while (inductionVariable < endIndex);
    return -1;
  }
  function fillHost(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    // Inline function 'kotlin.takeIf' call
    var this_0 = indexOfColonInHostPort(urlString, startIndex, endIndex);
    var tmp;
    if (this_0 > 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var colonIndex = tmp0_elvis_lhs == null ? endIndex : tmp0_elvis_lhs;
    var hostValue = substring(urlString, startIndex, colonIndex);
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.text.none' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(hostValue)) {
        var element = charSequenceGet(hostValue, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (isWhitespace(element)) {
          tmp$ret$2 = false;
          break $l$block;
        }
      }
      tmp$ret$2 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$2) {
      var message = 'Host cannot contain whitespace characters: "' + hostValue + '"';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
    _this__u8e3s4.g2r_1 = hostValue;
    var tmp_0;
    if ((colonIndex + 1 | 0) < endIndex) {
      tmp_0 = toInt(substring(urlString, colonIndex + 1 | 0, endIndex));
    } else {
      tmp_0 = 0;
    }
    _this__u8e3s4.o2s(tmp_0);
  }
  function parseQuery(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    if ((startIndex + 1 | 0) === endIndex) {
      _this__u8e3s4.h2r_1 = true;
      return endIndex;
    }
    // Inline function 'kotlin.takeIf' call
    var this_0 = indexOf(urlString, Char$__init__impl__fq95zl(35), startIndex + 1 | 0);
    var tmp;
    if (this_0 > 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    var fragmentStart = tmp0_elvis_lhs == null ? endIndex : tmp0_elvis_lhs;
    var rawParameters = parseQueryString(substring(urlString, startIndex + 1 | 0, fragmentStart), VOID, VOID, false);
    rawParameters.i2b(parseQuery$lambda(_this__u8e3s4));
    return fragmentStart;
  }
  function parseFragment(_this__u8e3s4, urlString, startIndex, endIndex) {
    _init_properties_URLParser_kt__sf11to();
    if (startIndex < endIndex && charCodeAt(urlString, startIndex) === Char$__init__impl__fq95zl(35)) {
      _this__u8e3s4.m2r_1 = substring(urlString, startIndex + 1 | 0, endIndex);
    }
  }
  function parseQuery$lambda($this_parseQuery) {
    return function (key, values) {
      $this_parseQuery.o2r_1.x2a(key, values);
      return Unit$instance;
    };
  }
  var properties_initialized_URLParser_kt_hd1g6a;
  function _init_properties_URLParser_kt__sf11to() {
    var state = properties_initialized_URLParser_kt_hd1g6a;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_URLParser_kt_hd1g6a = 0;
    try {
      ROOT_PATH = listOf('');
    } catch ($p) {
      var reason = $p;
      properties_initialized_URLParser_kt_hd1g6a = 2;
      staticInitializationFailure(reason);
    }
  }
  var URLProtocol$Companion$instance;
  function URLProtocol$Companion$getInstance() {
    URLProtocol$static_init();
    return URLProtocol$Companion$instance;
  }
  var URLProtocol$static_init_state;
  function URLProtocol$static_init() {
    var state = URLProtocol$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(URLProtocol);
    }
    URLProtocol$static_init_state = 0;
    try {
      if (URLProtocol$Companion$instance == null)
        new URLProtocol$Companion();
    } catch ($p) {
      var reason = $p;
      URLProtocol$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function URLProtocol$Companion() {
    URLProtocol$Companion$instance = this;
    this.q2s_1 = new URLProtocol('http', 80);
    this.r2s_1 = new URLProtocol('https', 443);
    this.s2s_1 = new URLProtocol('ws', 80);
    this.t2s_1 = new URLProtocol('wss', 443);
    this.u2s_1 = new URLProtocol('socks', 1080);
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = listOf_0([this.q2s_1, this.r2s_1, this.s2s_1, this.t2s_1, this.u2s_1]);
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp$ret$2 = element.q2r_1;
      destination.z2(tmp$ret$2, element);
    }
    this.v2s_1 = destination;
  }
  protoOf(URLProtocol$Companion).d2t = function (name) {
    // Inline function 'kotlin.let' call
    var it = toLowerCasePreservingASCIIRules(name);
    var tmp0_elvis_lhs = URLProtocol$Companion$getInstance().v2s_1.s2(it);
    return tmp0_elvis_lhs == null ? new URLProtocol(it, 0) : tmp0_elvis_lhs;
  };
  function URLProtocol(name, defaultPort) {
    URLProtocol$Companion$getInstance();
    URLProtocol$static_init();
    this.q2r_1 = name;
    this.r2r_1 = defaultPort;
    var tmp0 = this.q2r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0)) {
        var element = charSequenceGet(tmp0, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!isLowerCase(element)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$0) {
      var message = 'All characters should be lower case';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
  }
  protoOf(URLProtocol).toString = function () {
    return 'URLProtocol(' + 'name=' + this.q2r_1 + ', ' + 'defaultPort=' + this.r2r_1 + ')';
  };
  protoOf(URLProtocol).hashCode = function () {
    var result = getStringHashCode(this.q2r_1);
    result = imul(result, 31) + this.r2r_1 | 0;
    return result;
  };
  protoOf(URLProtocol).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof URLProtocol))
      return false;
    if (!(this.q2r_1 === other.q2r_1))
      return false;
    if (!(this.r2r_1 === other.r2r_1))
      return false;
    return true;
  };
  function isSecure(_this__u8e3s4) {
    return _this__u8e3s4.q2r_1 === 'https' || _this__u8e3s4.q2r_1 === 'wss';
  }
  function isWebsocket(_this__u8e3s4) {
    return _this__u8e3s4.q2r_1 === 'ws' || _this__u8e3s4.q2r_1 === 'wss';
  }
  function Url(urlString) {
    return URLBuilder_0(urlString).t2j();
  }
  function takeFrom_0(_this__u8e3s4, url) {
    _this__u8e3s4.j2r_1 = url.j2r_1;
    _this__u8e3s4.g2r_1 = url.g2r_1;
    _this__u8e3s4.o2s(url.i2r_1);
    _this__u8e3s4.n2r_1 = url.n2r_1;
    _this__u8e3s4.k2r_1 = url.k2r_1;
    _this__u8e3s4.l2r_1 = url.l2r_1;
    // Inline function 'kotlin.apply' call
    var this_0 = ParametersBuilder();
    appendAll(this_0, url.o2r_1);
    _this__u8e3s4.b2t(this_0);
    _this__u8e3s4.m2r_1 = url.m2r_1;
    _this__u8e3s4.h2r_1 = url.h2r_1;
    return _this__u8e3s4;
  }
  function URLBuilder_0(urlString) {
    return takeFrom(new URLBuilder(), urlString);
  }
  function get_hostWithPort(_this__u8e3s4) {
    return _this__u8e3s4.t2r_1 + ':' + _this__u8e3s4.e2t();
  }
  function appendUrlFullPath(_this__u8e3s4, encodedPath, encodedQueryParameters, trailingQuery) {
    var tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    if (!isBlank(encodedPath)) {
      tmp = !startsWith_1(encodedPath, '/');
    } else {
      tmp = false;
    }
    if (tmp) {
      _this__u8e3s4.s(Char$__init__impl__fq95zl(47));
    }
    _this__u8e3s4.b1(encodedPath);
    if (!encodedQueryParameters.r() || trailingQuery) {
      _this__u8e3s4.b1('?');
    }
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = encodedQueryParameters.w2a();
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var key = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var value = element.n1();
      var tmp_0;
      if (value.r()) {
        tmp_0 = listOf(to(key, null));
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(value, 10));
        var _iterator__ex2g4s_0 = value.t();
        while (_iterator__ex2g4s_0.u()) {
          var item = _iterator__ex2g4s_0.v();
          var tmp$ret$8 = to(key, item);
          destination_0.c1(tmp$ret$8);
        }
        tmp_0 = destination_0;
      }
      var list = tmp_0;
      addAll(destination, list);
    }
    joinTo(destination, _this__u8e3s4, '&', VOID, VOID, VOID, VOID, appendUrlFullPath$lambda);
  }
  function appendUserAndPassword(_this__u8e3s4, encodedUser, encodedPassword) {
    if (encodedUser == null) {
      return Unit$instance;
    }
    _this__u8e3s4.q(encodedUser);
    if (!(encodedPassword == null)) {
      _this__u8e3s4.s(Char$__init__impl__fq95zl(58));
      _this__u8e3s4.q(encodedPassword);
    }
    _this__u8e3s4.q('@');
  }
  function appendUrlFullPath$lambda(it) {
    var key = it.dg_1;
    var tmp;
    if (it.eg_1 == null) {
      tmp = key;
    } else {
      var value = toString_1(it.eg_1);
      tmp = key + '=' + value;
    }
    return tmp;
  }
  var Url$Companion$instance;
  function Url$Companion() {
  }
  function Url$Url$segments$delegate$lambda($pathSegments) {
    return function () {
      if ($pathSegments.r()) {
        return emptyList();
      }
      var tmp;
      var tmp_0;
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = first_0($pathSegments);
      if (charSequenceLength(this_0) === 0) {
        tmp_0 = $pathSegments.d1() > 1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = 1;
      } else {
        tmp = 0;
      }
      var start = tmp;
      var tmp_1;
      // Inline function 'kotlin.text.isEmpty' call
      var this_1 = last($pathSegments);
      if (charSequenceLength(this_1) === 0) {
        tmp_1 = get_lastIndex_0($pathSegments);
      } else {
        tmp_1 = get_lastIndex_0($pathSegments) + 1 | 0;
      }
      var end = tmp_1;
      return $pathSegments.p2(start, end);
    };
  }
  function Url$Url$encodedPath$delegate$lambda($pathSegments, this$0) {
    return function () {
      if ($pathSegments.r()) {
        return '';
      }
      var pathStartIndex = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(47), this$0.f2s_1.q2r_1.length + 3 | 0);
      if (pathStartIndex === -1) {
        return '';
      }
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([Char$__init__impl__fq95zl(63), Char$__init__impl__fq95zl(35)]);
      var pathEndIndex = indexOfAny(this$0.a2s_1, tmp$ret$0, pathStartIndex);
      if (pathEndIndex === -1) {
        return substring_0(this$0.a2s_1, pathStartIndex);
      }
      return substring(this$0.a2s_1, pathStartIndex, pathEndIndex);
    };
  }
  function Url$Url$encodedQuery$delegate$lambda(this$0) {
    return function () {
      var queryStart = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(63)) + 1 | 0;
      if (queryStart === 0) {
        return '';
      }
      var queryEnd = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(35), queryStart);
      if (queryEnd === -1) {
        return substring_0(this$0.a2s_1, queryStart);
      }
      return substring(this$0.a2s_1, queryStart, queryEnd);
    };
  }
  function Url$Url$encodedPathAndQuery$delegate$lambda(this$0) {
    return function () {
      var pathStart = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(47), this$0.f2s_1.q2r_1.length + 3 | 0);
      if (pathStart === -1) {
        return '';
      }
      var queryEnd = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(35), pathStart);
      if (queryEnd === -1) {
        return substring_0(this$0.a2s_1, pathStart);
      }
      return substring(this$0.a2s_1, pathStart, queryEnd);
    };
  }
  function Url$Url$encodedUser$delegate$lambda(this$0) {
    return function () {
      if (this$0.x2r_1 == null) {
        return null;
      }
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = this$0.x2r_1;
      if (charSequenceLength(this_0) === 0) {
        return '';
      }
      var usernameStart = this$0.f2s_1.q2r_1.length + 3 | 0;
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$1 = charArrayOf([Char$__init__impl__fq95zl(58), Char$__init__impl__fq95zl(64)]);
      var usernameEnd = indexOfAny(this$0.a2s_1, tmp$ret$1, usernameStart);
      return substring(this$0.a2s_1, usernameStart, usernameEnd);
    };
  }
  function Url$Url$encodedPassword$delegate$lambda(this$0) {
    return function () {
      if (this$0.y2r_1 == null) {
        return null;
      }
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = this$0.y2r_1;
      if (charSequenceLength(this_0) === 0) {
        return '';
      }
      var passwordStart = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(58), this$0.f2s_1.q2r_1.length + 3 | 0) + 1 | 0;
      var passwordEnd = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(64));
      return substring(this$0.a2s_1, passwordStart, passwordEnd);
    };
  }
  function Url$Url$encodedFragment$delegate$lambda(this$0) {
    return function () {
      var fragmentStart = indexOf(this$0.a2s_1, Char$__init__impl__fq95zl(35)) + 1 | 0;
      if (fragmentStart === 0) {
        return '';
      }
      return substring_0(this$0.a2s_1, fragmentStart);
    };
  }
  function Url_0(protocol, host, specifiedPort, pathSegments, parameters, fragment, user, password, trailingQuery, urlString) {
    this.t2r_1 = host;
    this.u2r_1 = specifiedPort;
    this.v2r_1 = parameters;
    this.w2r_1 = fragment;
    this.x2r_1 = user;
    this.y2r_1 = password;
    this.z2r_1 = trailingQuery;
    this.a2s_1 = urlString;
    var containsArg = this.u2r_1;
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg ? containsArg <= 65535 : false)) {
      var message = 'Port must be between 0 and 65535, or ' + 0 + ' if not set. Provided: ' + this.u2r_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_0(message));
    }
    this.b2s_1 = pathSegments;
    this.c2s_1 = pathSegments;
    this.d2s_1 = lazy_0(Url$Url$segments$delegate$lambda(pathSegments));
    this.e2s_1 = protocol;
    var tmp0_elvis_lhs = this.e2s_1;
    this.f2s_1 = tmp0_elvis_lhs == null ? URLProtocol$Companion$getInstance().q2s_1 : tmp0_elvis_lhs;
    this.g2s_1 = lazy_0(Url$Url$encodedPath$delegate$lambda(pathSegments, this));
    this.h2s_1 = lazy_0(Url$Url$encodedQuery$delegate$lambda(this));
    this.i2s_1 = lazy_0(Url$Url$encodedPathAndQuery$delegate$lambda(this));
    this.j2s_1 = lazy_0(Url$Url$encodedUser$delegate$lambda(this));
    this.k2s_1 = lazy_0(Url$Url$encodedPassword$delegate$lambda(this));
    this.l2s_1 = lazy_0(Url$Url$encodedFragment$delegate$lambda(this));
  }
  protoOf(Url_0).e2t = function () {
    // Inline function 'kotlin.takeUnless' call
    var this_0 = this.u2r_1;
    var tmp;
    if (!(this_0 === 0)) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    return tmp0_elvis_lhs == null ? this.f2s_1.r2r_1 : tmp0_elvis_lhs;
  };
  protoOf(Url_0).toString = function () {
    return this.a2s_1;
  };
  protoOf(Url_0).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof Url_0))
      THROW_CCE();
    return this.a2s_1 === other.a2s_1;
  };
  protoOf(Url_0).hashCode = function () {
    return getStringHashCode(this.a2s_1);
  };
  var UrlSerializer$instance;
  function UrlSerializer$getInstance() {
    if (UrlSerializer$instance == null)
      new UrlSerializer();
    return UrlSerializer$instance;
  }
  function UrlSerializer() {
    UrlSerializer$instance = this;
    this.f2t_1 = PrimitiveSerialDescriptor('io.ktor.http.Url', PrimitiveKind$STRING$getInstance());
  }
  protoOf(UrlSerializer).qp = function () {
    return this.f2t_1;
  };
  protoOf(UrlSerializer).rp = function (decoder) {
    return Url(decoder.ks());
  };
  function UrlDecodedParametersBuilder(encodedParametersBuilder) {
    this.g2t_1 = encodedParametersBuilder;
    this.h2t_1 = this.g2t_1.b2b();
  }
  protoOf(UrlDecodedParametersBuilder).t2j = function () {
    return decodeParameters(this.g2t_1);
  };
  protoOf(UrlDecodedParametersBuilder).b2b = function () {
    return this.h2t_1;
  };
  protoOf(UrlDecodedParametersBuilder).c2b = function (name) {
    var tmp0_safe_receiver = this.g2t_1.c2b(encodeURLParameter(name));
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp0_safe_receiver, 10));
      var _iterator__ex2g4s = tmp0_safe_receiver.t();
      while (_iterator__ex2g4s.u()) {
        var item = _iterator__ex2g4s.v();
        var tmp$ret$2 = decodeURLQueryComponent(item, VOID, VOID, true);
        destination.c1(tmp$ret$2);
      }
      tmp = destination;
    }
    return tmp;
  };
  protoOf(UrlDecodedParametersBuilder).d2b = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.g2t_1.d2b();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = decodeURLQueryComponent(item);
      destination.c1(tmp$ret$2);
    }
    return toSet(destination);
  };
  protoOf(UrlDecodedParametersBuilder).r = function () {
    return this.g2t_1.r();
  };
  protoOf(UrlDecodedParametersBuilder).w2a = function () {
    return decodeParameters(this.g2t_1).w2a();
  };
  protoOf(UrlDecodedParametersBuilder).g2b = function (name, value) {
    return this.g2t_1.g2b(encodeURLParameter(name), encodeURLParameterValue(value));
  };
  protoOf(UrlDecodedParametersBuilder).x2a = function (name, values) {
    var tmp = encodeURLParameter(name);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(values, 10));
    var _iterator__ex2g4s = values.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = encodeURLParameterValue(item);
      destination.c1(tmp$ret$2);
    }
    return this.g2t_1.x2a(tmp, destination);
  };
  protoOf(UrlDecodedParametersBuilder).v2 = function () {
    return this.g2t_1.v2();
  };
  function encodeParameters(parameters) {
    // Inline function 'kotlin.apply' call
    var this_0 = ParametersBuilder();
    appendAllEncoded(this_0, parameters);
    return this_0;
  }
  function decodeParameters(parameters) {
    // Inline function 'kotlin.apply' call
    var this_0 = ParametersBuilder();
    appendAllDecoded(this_0, parameters);
    return this_0.t2j();
  }
  function appendAllEncoded(_this__u8e3s4, parameters) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = parameters.d2b().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp0_elvis_lhs = parameters.c2b(element);
      var values = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
      var tmp = encodeURLParameter(element);
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(values, 10));
      var _iterator__ex2g4s_0 = values.t();
      while (_iterator__ex2g4s_0.u()) {
        var item = _iterator__ex2g4s_0.v();
        var tmp$ret$4 = encodeURLParameterValue(item);
        destination.c1(tmp$ret$4);
      }
      _this__u8e3s4.x2a(tmp, destination);
    }
  }
  function appendAllDecoded(_this__u8e3s4, parameters) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = parameters.d2b().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp0_elvis_lhs = parameters.c2b(element);
      var values = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
      var tmp = decodeURLQueryComponent(element);
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(values, 10));
      var _iterator__ex2g4s_0 = values.t();
      while (_iterator__ex2g4s_0.u()) {
        var item = _iterator__ex2g4s_0.v();
        var tmp$ret$4 = decodeURLQueryComponent(item, VOID, VOID, true);
        destination.c1(tmp$ret$4);
      }
      _this__u8e3s4.x2a(tmp, destination);
    }
  }
  var properties_initialized_HttpAuthHeader_kt_y7nech;
  function ByteArrayContent(bytes, contentType, status) {
    contentType = contentType === VOID ? null : contentType;
    status = status === VOID ? null : status;
    OutgoingContent$ByteArrayContent.call(this);
    this.j2t_1 = bytes;
    this.k2t_1 = contentType;
    this.l2t_1 = status;
  }
  protoOf(ByteArrayContent).m2t = function () {
    return this.k2t_1;
  };
  protoOf(ByteArrayContent).n2t = function () {
    return fromInt(this.j2t_1.length);
  };
  protoOf(ByteArrayContent).o2t = function () {
    return this.j2t_1;
  };
  var properties_initialized_CachingOptions_kt_gyxkn5;
  function PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).j25 = function ($completion) {
    return this.z2f($completion).y8();
  };
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).l9 = function ($completion) {
    return this.j25($completion);
  };
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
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
  protoOf(PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s).z2f = function (completion) {
    return new PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s(completion);
  };
  function PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s_0(resultContinuation) {
    var i = new PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s(resultContinuation);
    return constructCallableReference(function ($completion) {
      return i.j25($completion);
    }, 0);
  }
  function PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).j25 = function ($completion) {
    return this.z2f($completion).y8();
  };
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).l9 = function ($completion) {
    return this.j25($completion);
  };
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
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
  protoOf(PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6).z2f = function (completion) {
    return new PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6(completion);
  };
  function PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6_0(resultContinuation) {
    var i = new PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6(resultContinuation);
    return constructCallableReference(function ($completion) {
      return i.j25($completion);
    }, 0);
  }
  function PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$lambda_g8nax() {
    return Unit$instance;
  }
  function PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).j25 = function ($completion) {
    return this.z2f($completion).y8();
  };
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).l9 = function ($completion) {
    return this.j25($completion);
  };
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        if (tmp === 0) {
          this.r8_1 = 1;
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
  protoOf(PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94).z2f = function (completion) {
    return new PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94(completion);
  };
  function PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94_0(resultContinuation) {
    var i = new PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94(resultContinuation);
    return constructCallableReference(function ($completion) {
      return i.j25($completion);
    }, 0);
  }
  function PartData$FormItem(value, dispose, partHeaders, release) {
    var tmp;
    if (release === VOID) {
      tmp = PartData$FormItem$PartData$FormItem$_init_$slambda_qtxp0s_0(null);
    } else {
      tmp = release;
    }
    release = tmp;
    PartData.call(this, dispose, partHeaders, release);
    this.t2u_1 = value;
  }
  function PartData$FileItem() {
  }
  function PartData$BinaryItem(provider, dispose, partHeaders, release) {
    var tmp;
    if (release === VOID) {
      tmp = PartData$BinaryItem$PartData$BinaryItem$_init_$slambda_bexmw6_0(null);
    } else {
      tmp = release;
    }
    release = tmp;
    PartData.call(this, dispose, partHeaders, release);
    this.z2u_1 = provider;
  }
  function PartData$BinaryChannelItem(provider, partHeaders) {
    var tmp = PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$lambda_g8nax;
    PartData.call(this, tmp, partHeaders, PartData$BinaryChannelItem$PartData$BinaryChannelItem$_init_$slambda_kawr94_0(null));
    this.f2v_1 = provider;
  }
  function PartData$PartData$contentDisposition$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.h2v_1.qd('Content-Disposition');
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = ContentDisposition$Companion$getInstance().xn(tmp0_safe_receiver);
      }
      return tmp;
    };
  }
  function PartData$PartData$contentType$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.h2v_1.qd('Content-Type');
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = ContentType$Companion$getInstance().xn(tmp0_safe_receiver);
      }
      return tmp;
    };
  }
  function PartData(dispose, headers, release) {
    this.g2v_1 = dispose;
    this.h2v_1 = headers;
    this.i2v_1 = release;
    var tmp = LazyThreadSafetyMode$NONE$getInstance();
    this.j2v_1 = lazy(tmp, PartData$PartData$contentDisposition$delegate$lambda(this));
    var tmp_0 = LazyThreadSafetyMode$NONE$getInstance();
    this.k2v_1 = lazy(tmp_0, PartData$PartData$contentType$delegate$lambda(this));
  }
  function MultiPartData() {
  }
  var NullBody$instance;
  function NullBody() {
  }
  function OutgoingContent$NoContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$ReadChannelContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$WriteChannelContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$ByteArrayContent() {
    OutgoingContent.call(this);
  }
  function OutgoingContent$ProtocolUpgrade() {
  }
  function OutgoingContent$ContentWrapper() {
  }
  protoOf(OutgoingContent$ContentWrapper).s2v = function () {
    return this.r2v_1;
  };
  function OutgoingContent() {
    this.p2t_1 = null;
  }
  protoOf(OutgoingContent).m2t = function () {
    return null;
  };
  protoOf(OutgoingContent).n2t = function () {
    return null;
  };
  protoOf(OutgoingContent).b2o = function () {
    return Headers$Companion$getInstance().v2n_1;
  };
  function isEmpty(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof OutgoingContent$NoContent) {
      tmp = true;
    } else {
      if (_this__u8e3s4 instanceof OutgoingContent$ContentWrapper) {
        tmp = isEmpty(_this__u8e3s4.s2v());
      } else {
        tmp = false;
      }
    }
    return tmp;
  }
  function TextContent(text, contentType, status) {
    status = status === VOID ? null : status;
    OutgoingContent$ByteArrayContent.call(this);
    this.u2v_1 = text;
    this.v2v_1 = contentType;
    this.w2v_1 = status;
    var tmp0_elvis_lhs = charset(this.v2v_1);
    this.x2v_1 = toByteArray(this.u2v_1, tmp0_elvis_lhs == null ? Charsets$getInstance().n27_1 : tmp0_elvis_lhs);
  }
  protoOf(TextContent).m2t = function () {
    return this.v2v_1;
  };
  protoOf(TextContent).n2t = function () {
    return fromInt(this.x2v_1.length);
  };
  protoOf(TextContent).o2t = function () {
    return this.x2v_1;
  };
  protoOf(TextContent).toString = function () {
    return 'TextContent[' + this.v2v_1.toString() + '] "' + take(this.u2v_1, 30) + '"';
  };
  var VersionCheckResult$static_init_state;
  var properties_initialized_Versions_kt_h2ryo3;
  function get_origin(_this__u8e3s4) {
    return PlatformUtils$getInstance().o2a_1 ? locationOrigin() : 'http://localhost';
  }
  function locationOrigin() {
    return function () {
      var tmpLocation = null;
      if (typeof window !== 'undefined') {
        tmpLocation = window.location;
      } else if (typeof self !== 'undefined') {
        tmpLocation = self.location;
      }
      var origin = '';
      if (tmpLocation) {
        origin = tmpLocation.origin;
      }
      return origin && origin != 'null' ? origin : 'http://localhost';
    }();
  }
  //region block: post-declaration
  protoOf(EmptyHeaders).qd = get;
  protoOf(EmptyHeaders).i2b = forEach;
  protoOf(EmptyParameters).qd = get;
  protoOf(EmptyParameters).i2b = forEach;
  //endregion
  //region block: init
  AsciiBitSet$Companion$instance = new AsciiBitSet$Companion();
  CacheControl$Visibility$static_init_state = 1;
  properties_initialized_Codecs_kt_hkj9s1 = 1;
  ContentDisposition$static_init_state = 1;
  ContentType$static_init_state = 1;
  properties_initialized_ContentTypes_kt_1k2nnm = 1;
  properties_initialized_Cookie_kt_v547l2 = 1;
  properties_initialized_DateUtils_kt_j3k3il = 1;
  properties_initialized_FileContentType_kt_tilreh = 1;
  HeaderValueWithParameters$Companion$instance = new HeaderValueWithParameters$Companion();
  properties_initialized_HeaderValueWithParameters_kt_yu5xg = 1;
  Headers$static_init_state = 1;
  HeadersImpl$static_init_state = 1;
  EmptyHeaders$static_init_state = 1;
  HeadersSingleImpl$static_init_state = 1;
  properties_initialized_HttpHeaders_kt_3d6wem = 1;
  HttpMethod$static_init_state = 1;
  properties_initialized_HttpMethod_kt_ogor3f = 1;
  HttpProtocolVersion$static_init_state = 1;
  HttpStatusCode$static_init_state = 1;
  properties_initialized_IpParser_kt_4lpsd4 = 1;
  properties_initialized_Mimes_kt_17yhjj = 1;
  Parameters$static_init_state = 1;
  EmptyParameters$static_init_state = 1;
  ParametersImpl$static_init_state = 1;
  URLBuilder$static_init_state = 1;
  properties_initialized_URLParser_kt_hd1g6a = 1;
  URLProtocol$static_init_state = 1;
  Url$Companion$instance = new Url$Companion();
  properties_initialized_HttpAuthHeader_kt_y7nech = 1;
  properties_initialized_CachingOptions_kt_gyxkn5 = 1;
  NullBody$instance = new NullBody();
  VersionCheckResult$static_init_state = 1;
  properties_initialized_Versions_kt_h2ryo3 = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = NullBody$instance;
  _.$_$.b = ContentType$Application$getInstance;
  _.$_$.c = ContentType$Companion$getInstance;
  _.$_$.d = ContentType$Image$getInstance;
  _.$_$.e = ContentType$MultiPart$getInstance;
  _.$_$.f = ContentType$Text$getInstance;
  _.$_$.g = ContentType$Video$getInstance;
  _.$_$.h = Headers$Companion$getInstance;
  _.$_$.i = HttpHeaders$getInstance;
  _.$_$.j = HttpMethod$Companion$getInstance;
  _.$_$.k = HttpProtocolVersion$Companion$getInstance;
  _.$_$.l = HttpStatusCode$Companion$getInstance;
  _.$_$.m = Parameters$Companion$getInstance;
  _.$_$.n = URLProtocol$Companion$getInstance;
  _.$_$.o = ContentType$ContentType_init_$Create$;
  _.$_$.p = ByteArrayContent;
  _.$_$.q = MultiPartData;
  _.$_$.r = NullBody;
  _.$_$.s = OutgoingContent$ByteArrayContent;
  _.$_$.t = OutgoingContent$ContentWrapper;
  _.$_$.u = OutgoingContent$NoContent;
  _.$_$.v = OutgoingContent$ProtocolUpgrade;
  _.$_$.w = OutgoingContent$ReadChannelContent;
  _.$_$.x = OutgoingContent$WriteChannelContent;
  _.$_$.y = OutgoingContent;
  _.$_$.z = PartData$BinaryChannelItem;
  _.$_$.a1 = PartData$BinaryItem;
  _.$_$.b1 = PartData$FileItem;
  _.$_$.c1 = PartData$FormItem;
  _.$_$.d1 = TextContent;
  _.$_$.e1 = isEmpty;
  _.$_$.f1 = HeadersBuilder;
  _.$_$.g1 = HttpStatusCode;
  _.$_$.h1 = ParametersBuilder;
  _.$_$.i1 = URLBuilder_0;
  _.$_$.j1 = URLBuilder;
  _.$_$.k1 = UnsafeHeaderException;
  _.$_$.l1 = Url;
  _.$_$.m1 = append;
  _.$_$.n1 = get_authority;
  _.$_$.o1 = charset_0;
  _.$_$.p1 = charset;
  _.$_$.q1 = contentLength;
  _.$_$.r1 = contentType_0;
  _.$_$.s1 = contentType;
  _.$_$.t1 = encodeURLParameter;
  _.$_$.u1 = set_encodedPath;
  _.$_$.v1 = formUrlEncode;
  _.$_$.w1 = headersOf;
  _.$_$.x1 = get_hostWithPort;
  _.$_$.y1 = isQuoted;
  _.$_$.z1 = isSecure;
  _.$_$.a2 = isWebsocket;
  _.$_$.b2 = quote;
  _.$_$.c2 = set;
  _.$_$.d2 = get_supportsRequestBody;
  _.$_$.e2 = takeFrom_0;
  _.$_$.f2 = takeFrom;
  _.$_$.g2 = withCharset;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-http.js.map
