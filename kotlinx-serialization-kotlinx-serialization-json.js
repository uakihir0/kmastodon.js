(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-json'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a2;
  var protoOf = kotlin_kotlin.$_$.sb;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var VOID = kotlin_kotlin.$_$.c;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var toString = kotlin_kotlin.$_$.wb;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var charSequenceLength = kotlin_kotlin.$_$.ia;
  var charSequenceGet = kotlin_kotlin.$_$.ha;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.g;
  var equals = kotlin_kotlin.$_$.na;
  var toString_0 = kotlin_kotlin.$_$.sg;
  var Enum = kotlin_kotlin.$_$.gf;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l1;
  var initMetadataForInterface = kotlin_kotlin.$_$.xa;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var numberRangeToNumber = kotlin_kotlin.$_$.pb;
  var THROW_CCE = kotlin_kotlin.$_$.qf;
  var ClosedRange = kotlin_kotlin.$_$.ac;
  var isInterface = kotlin_kotlin.$_$.ib;
  var contains = kotlin_kotlin.$_$.ec;
  var convertToInt = kotlin_kotlin.$_$.k9;
  var NumberFormatException$NumberFormatException_init_$Create$ = kotlin_kotlin.$_$.q4;
  var toDoubleOrNull = kotlin_kotlin.$_$.ge;
  var toDouble = kotlin_kotlin.$_$.he;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.j4;
  var hashCode = kotlin_kotlin.$_$.sa;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.t3;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var KtList = kotlin_kotlin.$_$.e5;
  var KtMap = kotlin_kotlin.$_$.g5;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v1;
  var getKClassFromExpression = kotlin_kotlin.$_$.lc;
  var getBooleanHashCode = kotlin_kotlin.$_$.pa;
  var getStringHashCode = kotlin_kotlin.$_$.ra;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.h2;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h2;
  var PolymorphicKind$SEALED$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var PrimitiveKind$STRING$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var MapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s;
  var SerialKind$ENUM$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var KProperty1 = kotlin_kotlin.$_$.rc;
  var getPropertyCallableRef = kotlin_kotlin.$_$.qa;
  var constructCallableReference = kotlin_kotlin.$_$.la;
  var lazy = kotlin_kotlin.$_$.og;
  var get_isNullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var get_isInline = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var get_annotations = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var captureStack = kotlin_kotlin.$_$.da;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i2;
  var SerializationException$SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var defineProp = kotlin_kotlin.$_$.ma;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var charSequenceSubSequence = kotlin_kotlin.$_$.ja;
  var coerceAtLeast = kotlin_kotlin.$_$.bc;
  var coerceAtMost = kotlin_kotlin.$_$.cc;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.u3;
  var isBlank = kotlin_kotlin.$_$.id;
  var Collection = kotlin_kotlin.$_$.z4;
  var SerializationException$SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p;
  var StructureKind$CLASS$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.i3;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.z2;
  var singleOrNull = kotlin_kotlin.$_$.p7;
  var emptyMap = kotlin_kotlin.$_$.l6;
  var getValue = kotlin_kotlin.$_$.t6;
  var copyOf = kotlin_kotlin.$_$.f6;
  var arrayCopy = kotlin_kotlin.$_$.o5;
  var StructureKind$LIST$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var SerialKind$CONTEXTUAL$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var StructureKind$MAP$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var SerialKind$ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var contextual = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c2;
  var SerializersModuleCollector = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d2;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.ef;
  var invoke = kotlin_kotlin.$_$.jg;
  var CoroutineImpl = kotlin_kotlin.$_$.y8;
  var DeepRecursiveScope = kotlin_kotlin.$_$.ff;
  var Unit = kotlin_kotlin.$_$.bg;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.g8;
  var initMetadataForLambda = kotlin_kotlin.$_$.ya;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.va;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j1;
  var AbstractDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n1;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e2;
  var getKClass = kotlin_kotlin.$_$.mc;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j2;
  var substringBefore = kotlin_kotlin.$_$.be;
  var removeSuffix = kotlin_kotlin.$_$.qd;
  var substringAfter = kotlin_kotlin.$_$.ae;
  var contains_0 = kotlin_kotlin.$_$.xc;
  var plus = kotlin_kotlin.$_$.qg;
  var missingFieldExceptionWithNewMessage = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x1;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g2;
  var convertToByte = kotlin_kotlin.$_$.j9;
  var fromInt = kotlin_kotlin.$_$.o9;
  var equalsLong = kotlin_kotlin.$_$.n9;
  var convertToShort = kotlin_kotlin.$_$.l9;
  var IllegalArgumentException = kotlin_kotlin.$_$.jf;
  var isFinite = kotlin_kotlin.$_$.lg;
  var isFinite_0 = kotlin_kotlin.$_$.kg;
  var charCodeAt = kotlin_kotlin.$_$.ga;
  var toUInt = kotlin_kotlin.$_$.pe;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.a1;
  var toULong = kotlin_kotlin.$_$.qe;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.h1;
  var toUByte = kotlin_kotlin.$_$.oe;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.t;
  var toUShort = kotlin_kotlin.$_$.re;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.o1;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.r2;
  var serializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.s2;
  var serializer_1 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.q2;
  var serializer_2 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var serializer_3 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v;
  var setOf = kotlin_kotlin.$_$.o7;
  var equals_0 = kotlin_kotlin.$_$.dd;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.m;
  var numberToChar = kotlin_kotlin.$_$.qb;
  var toString_1 = kotlin_kotlin.$_$.n;
  var toByte = kotlin_kotlin.$_$.ub;
  var NamedValueDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var startsWith = kotlin_kotlin.$_$.wd;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var single = kotlin_kotlin.$_$.td;
  var Char = kotlin_kotlin.$_$.bf;
  var toInt = kotlin_kotlin.$_$.ke;
  var toList = kotlin_kotlin.$_$.w7;
  var toNumber = kotlin_kotlin.$_$.z9;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.pg;
  var last = kotlin_kotlin.$_$.b7;
  var removeLast = kotlin_kotlin.$_$.l7;
  var lastIndexOf = kotlin_kotlin.$_$.od;
  var Long = kotlin_kotlin.$_$.lf;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.i;
  var multiply = kotlin_kotlin.$_$.s9;
  var add = kotlin_kotlin.$_$.f9;
  var subtract = kotlin_kotlin.$_$.y9;
  var compare = kotlin_kotlin.$_$.i9;
  var numberToLong = kotlin_kotlin.$_$.u9;
  var negate = kotlin_kotlin.$_$.t9;
  var charArray = kotlin_kotlin.$_$.fa;
  var indexOf = kotlin_kotlin.$_$.gd;
  var indexOf_0 = kotlin_kotlin.$_$.hd;
  var substring = kotlin_kotlin.$_$.de;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.b3;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Json, 'Json');
  initMetadataForObject(Json$Default, 'Default', VOID, Json);
  initMetadataForClass(JsonBuilder, 'JsonBuilder');
  initMetadataForClass(JsonImpl, 'JsonImpl', VOID, Json);
  initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
  initMetadataForClass(JsonIgnoreUnknownKeys, 'JsonIgnoreUnknownKeys');
  initMetadataForClass(JsonNames, 'JsonNames');
  initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
  initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
  initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForCompanion(JsonElement$Companion);
  initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer$getInstance});
  initMetadataForCompanion(JsonPrimitive$Companion);
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer$getInstance});
  initMetadataForCompanion(JsonArray$Companion);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [KtList], VOID, VOID, {0: JsonArraySerializer$getInstance});
  initMetadataForCompanion(JsonObject$Companion);
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [KtMap], VOID, VOID, {0: JsonObjectSerializer$getInstance});
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, [SerializerFactory], VOID, VOID, {0: JsonNullSerializer$getInstance});
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonArraySerializer$JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonObjectSerializer$JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
  initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
  initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
  initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
  initMetadataForObject(JsonPath$Tombstone, 'Tombstone');
  initMetadataForObject(JsonPath$RedactedKey, 'RedactedKey');
  initMetadataForClass(JsonPath, 'JsonPath');
  initMetadataForClass(JsonSerializersModuleValidator, 'JsonSerializersModuleValidator', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForLambda(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(JsonTreeReader$$readObjectCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [1]);
  initMetadataForClass(LexerMode, 'LexerMode', VOID, Enum);
  initMetadataForClass(DescriptorSchemaCache$Key, 'Key', DescriptorSchemaCache$Key);
  initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
  initMetadataForClass(StreamingJsonDecoder$DiscriminatorHolder, 'DiscriminatorHolder');
  initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [JsonDecoder]);
  initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [JsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
  initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
  initMetadataForObject(CharMappings, 'CharMappings');
  initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
  initMetadataForClass(StringJsonLexerWithComments, 'StringJsonLexerWithComments', VOID, StringJsonLexer);
  //endregion
  var Json$Default$instance;
  function Json$Default$getInstance() {
    Json$static_init();
    return Json$Default$instance;
  }
  var Json$static_init_state;
  function Json$static_init() {
    var state = Json$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Json);
    }
    Json$static_init_state = 0;
    try {
      if (Json$Default$instance == null)
        new Json$Default();
    } catch ($p) {
      var reason = $p;
      Json$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Json$Default() {
    Json$Default$instance = this;
    Json.call(this, new JsonConfiguration(), EmptySerializersModule());
  }
  function Json(configuration, serializersModule) {
    Json$Default$getInstance();
    Json$static_init();
    this.l4k_1 = configuration;
    this.m4k_1 = serializersModule;
    this.n4k_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).et = function () {
    return this.m4k_1;
  };
  protoOf(Json).o4k = function (deserializer, string) {
    var lexer = StringJsonLexer_0(this, string);
    var input = new StreamingJsonDecoder(this, LexerMode$OBJ$getInstance(), lexer, deserializer.qp(), null);
    var result = input.os(deserializer);
    lexer.c4l();
    return result;
  };
  function Json_0(from, builderAction) {
    from = from === VOID ? Json$Default$getInstance() : from;
    var builder = new JsonBuilder(from);
    builderAction(builder);
    var conf = builder.x4l();
    return new JsonImpl(conf, builder.u4l_1);
  }
  function JsonBuilder(json) {
    this.d4l_1 = json.l4k_1.y4l_1;
    this.e4l_1 = json.l4k_1.d4m_1;
    this.f4l_1 = json.l4k_1.z4l_1;
    this.g4l_1 = json.l4k_1.a4m_1;
    this.h4l_1 = json.l4k_1.c4m_1;
    this.i4l_1 = json.l4k_1.e4m_1;
    this.j4l_1 = json.l4k_1.f4m_1;
    this.k4l_1 = json.l4k_1.h4m_1;
    this.l4l_1 = json.l4k_1.o4m_1;
    this.m4l_1 = json.l4k_1.j4m_1;
    this.n4l_1 = json.l4k_1.k4m_1;
    this.o4l_1 = json.l4k_1.l4m_1;
    this.p4l_1 = json.l4k_1.m4m_1;
    this.q4l_1 = json.l4k_1.n4m_1;
    this.r4l_1 = json.l4k_1.i4m_1;
    this.s4l_1 = json.l4k_1.b4m_1;
    this.t4l_1 = json.l4k_1.g4m_1;
    this.u4l_1 = json.et();
    this.v4l_1 = json.l4k_1.p4m_1;
    this.w4l_1 = json.l4k_1.q4m_1;
  }
  protoOf(JsonBuilder).x4l = function () {
    if (this.t4l_1) {
      // Inline function 'kotlin.require' call
      if (!(this.k4l_1 === 'type')) {
        var message = 'Class discriminator should not be specified when array polymorphism is specified';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      // Inline function 'kotlin.require' call
      if (!this.l4l_1.equals(ClassDiscriminatorMode$POLYMORPHIC$getInstance())) {
        var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
      }
    }
    if (!this.h4l_1) {
      // Inline function 'kotlin.require' call
      if (!(this.i4l_1 === '    ')) {
        var message_1 = 'Indent should not be specified when default printing mode is used';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
      }
    } else if (!(this.i4l_1 === '    ')) {
      var tmp0 = this.i4l_1;
      var tmp$ret$6;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(tmp0)) {
          var element = charSequenceGet(tmp0, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          if (!(element === Char$__init__impl__fq95zl(32) || element === Char$__init__impl__fq95zl(9) || element === Char$__init__impl__fq95zl(13) || element === Char$__init__impl__fq95zl(10))) {
            tmp$ret$6 = false;
            break $l$block;
          }
        }
        tmp$ret$6 = true;
      }
      var allWhitespaces = tmp$ret$6;
      // Inline function 'kotlin.require' call
      if (!allWhitespaces) {
        var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.i4l_1;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
    return new JsonConfiguration(this.d4l_1, this.f4l_1, this.g4l_1, this.s4l_1, this.h4l_1, this.e4l_1, this.i4l_1, this.j4l_1, this.t4l_1, this.k4l_1, this.r4l_1, this.m4l_1, this.n4l_1, this.o4l_1, this.p4l_1, this.q4l_1, this.l4l_1, this.v4l_1, this.w4l_1);
  };
  var JsonImpl$static_init_state;
  function JsonImpl$static_init() {
    var state = JsonImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonImpl);
    }
    JsonImpl$static_init_state = 0;
    try {
      Json$static_init();
    } catch ($p) {
      var reason = $p;
      JsonImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonImpl$validateConfiguration($this) {
    if (equals($this.et(), EmptySerializersModule()))
      return Unit$instance;
    var collector = new JsonSerializersModuleValidator($this.l4k_1);
    $this.et().k15(collector);
  }
  function JsonImpl(configuration, module_0) {
    JsonImpl$static_init();
    Json.call(this, configuration, module_0);
    JsonImpl$validateConfiguration(this);
  }
  function JsonClassDiscriminator() {
  }
  function JsonIgnoreUnknownKeys() {
  }
  function JsonNames() {
  }
  function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, allowComments, classDiscriminatorMode, exceptionsWithDebugInfo, maxNestingDepth) {
    encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
    ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
    isLenient = isLenient === VOID ? false : isLenient;
    allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
    prettyPrint = prettyPrint === VOID ? false : prettyPrint;
    explicitNulls = explicitNulls === VOID ? true : explicitNulls;
    prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
    coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
    useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
    classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
    allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
    useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
    namingStrategy = namingStrategy === VOID ? null : namingStrategy;
    decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
    allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
    allowComments = allowComments === VOID ? false : allowComments;
    classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode$POLYMORPHIC$getInstance() : classDiscriminatorMode;
    exceptionsWithDebugInfo = exceptionsWithDebugInfo === VOID ? true : exceptionsWithDebugInfo;
    maxNestingDepth = maxNestingDepth === VOID ? 400 : maxNestingDepth;
    this.y4l_1 = encodeDefaults;
    this.z4l_1 = ignoreUnknownKeys;
    this.a4m_1 = isLenient;
    this.b4m_1 = allowStructuredMapKeys;
    this.c4m_1 = prettyPrint;
    this.d4m_1 = explicitNulls;
    this.e4m_1 = prettyPrintIndent;
    this.f4m_1 = coerceInputValues;
    this.g4m_1 = useArrayPolymorphism;
    this.h4m_1 = classDiscriminator;
    this.i4m_1 = allowSpecialFloatingPointValues;
    this.j4m_1 = useAlternativeNames;
    this.k4m_1 = namingStrategy;
    this.l4m_1 = decodeEnumsCaseInsensitive;
    this.m4m_1 = allowTrailingComma;
    this.n4m_1 = allowComments;
    this.o4m_1 = classDiscriminatorMode;
    this.p4m_1 = exceptionsWithDebugInfo;
    this.q4m_1 = maxNestingDepth;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.y4l_1 + ', ignoreUnknownKeys=' + this.z4l_1 + ', isLenient=' + this.a4m_1 + ', ' + ('allowStructuredMapKeys=' + this.b4m_1 + ', prettyPrint=' + this.c4m_1 + ', explicitNulls=' + this.d4m_1 + ', ') + ("prettyPrintIndent='" + this.e4m_1 + "', coerceInputValues=" + this.f4m_1 + ', useArrayPolymorphism=' + this.g4m_1 + ', ') + ("classDiscriminator='" + this.h4m_1 + "', allowSpecialFloatingPointValues=" + this.i4m_1 + ', ') + ('useAlternativeNames=' + this.j4m_1 + ', namingStrategy=' + toString_0(this.k4m_1) + ', decodeEnumsCaseInsensitive=' + this.l4m_1 + ', ') + ('allowTrailingComma=' + this.m4m_1 + ', allowComments=' + this.n4m_1 + ', classDiscriminatorMode=' + this.o4m_1.toString() + ', ') + ('exceptionsWithDebugInfo=' + this.p4m_1 + ', maxNestingDepth=' + this.q4m_1 + ')');
  };
  var ClassDiscriminatorMode$static_init_state;
  function ClassDiscriminatorMode$static_init() {
    var state = ClassDiscriminatorMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ClassDiscriminatorMode);
    }
    ClassDiscriminatorMode$static_init_state = 0;
    try {
      ClassDiscriminatorMode$NONE$instance = new ClassDiscriminatorMode('NONE', 0);
      ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
      ClassDiscriminatorMode$POLYMORPHIC$instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
    } catch ($p) {
      var reason = $p;
      ClassDiscriminatorMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var ClassDiscriminatorMode$NONE$instance;
  var ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  var ClassDiscriminatorMode$POLYMORPHIC$instance;
  function ClassDiscriminatorMode$NONE$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$NONE$instance;
  }
  function ClassDiscriminatorMode$POLYMORPHIC$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$POLYMORPHIC$instance;
  }
  function ClassDiscriminatorMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function JsonDecoder() {
  }
  var jsonUnquotedLiteralDescriptor;
  var JsonElement$Companion$instance;
  function JsonElement$Companion() {
  }
  function JsonElement() {
  }
  var JsonPrimitive$Companion$instance;
  function JsonPrimitive$Companion() {
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.g3f();
  };
  protoOf(JsonPrimitive).t4m = function (builder) {
    builder.q(this.g3f());
  };
  function get_intOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    var tmp0_elvis_lhs = tmp;
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var result = tmp_1;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      return null;
    return convertToInt(result);
  }
  function get_int(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    var result = tmp;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      throw NumberFormatException$NumberFormatException_init_$Create$(_this__u8e3s4.g3f() + ' is not an Int');
    return convertToInt(result);
  }
  function get_longOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function get_long(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  function get_floatOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloatOrNull' call
    var this_0 = _this__u8e3s4.g3f();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDoubleOrNull(this_0);
  }
  function get_float(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloat' call
    var this_0 = _this__u8e3s4.g3f();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDouble(this_0);
  }
  function get_doubleOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDoubleOrNull(_this__u8e3s4.g3f());
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.g3f());
  }
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull(_this__u8e3s4.g3f());
  }
  function get_boolean(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = toBooleanStrictOrNull(_this__u8e3s4.g3f());
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$(_this__u8e3s4.toString() + ' does not represent a Boolean');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var JsonArray$Companion$instance;
  function JsonArray$Companion() {
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.w4m_1 = content;
  }
  protoOf(JsonArray).equals = function (other) {
    return equals(this.w4m_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.w4m_1);
  };
  protoOf(JsonArray).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.w4m_1.d1() + 1 | 0, 2);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.t4m(this_0);
    return this_0.toString();
  };
  protoOf(JsonArray).t4m = function (builder) {
    builder.s(Char$__init__impl__fq95zl(91));
    var first = true;
    var _iterator__ex2g4s = this.w4m_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      element.t4m(builder);
    }
    builder.s(Char$__init__impl__fq95zl(93));
  };
  protoOf(JsonArray).r = function () {
    return this.w4m_1.r();
  };
  protoOf(JsonArray).x4m = function (element) {
    return this.w4m_1.j2(element);
  };
  protoOf(JsonArray).j2 = function (element) {
    if (!(element instanceof JsonElement))
      return false;
    var tmp = ensureNotNull(element);
    return this.x4m(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).t = function () {
    return this.w4m_1.t();
  };
  protoOf(JsonArray).y4m = function (elements) {
    return this.w4m_1.k2(elements);
  };
  protoOf(JsonArray).k2 = function (elements) {
    return this.y4m(elements);
  };
  protoOf(JsonArray).h1 = function (index) {
    return this.w4m_1.h1(index);
  };
  protoOf(JsonArray).z4m = function (element) {
    return this.w4m_1.m2(element);
  };
  protoOf(JsonArray).m2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.z4m(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).a4n = function (element) {
    return this.w4m_1.n2(element);
  };
  protoOf(JsonArray).n2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.a4n(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).o2 = function () {
    return this.w4m_1.o2();
  };
  protoOf(JsonArray).j1 = function (index) {
    return this.w4m_1.j1(index);
  };
  protoOf(JsonArray).p2 = function (fromIndex, toIndex) {
    return this.w4m_1.p2(fromIndex, toIndex);
  };
  protoOf(JsonArray).asJsReadonlyArrayView = function () {
    return this.w4m_1.asJsReadonlyArrayView();
  };
  protoOf(JsonArray).d1 = function () {
    return this.w4m_1.d1();
  };
  var JsonObject$Companion$instance;
  function JsonObject$Companion() {
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.b4n_1 = content;
  }
  protoOf(JsonObject).equals = function (other) {
    return equals(this.b4n_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.b4n_1);
  };
  protoOf(JsonObject).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.b4n_1.d1(), 6);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.t4m(this_0);
    return this_0.toString();
  };
  protoOf(JsonObject).t4m = function (builder) {
    builder.s(Char$__init__impl__fq95zl(123));
    var first = true;
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.b4n_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var key = _destruct__k2r9zo.m1();
      // Inline function 'kotlin.collections.component2' call
      var value = _destruct__k2r9zo.n1();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      printQuoted(builder, key);
      builder.s(Char$__init__impl__fq95zl(58));
      value.t4m(builder);
    }
    builder.s(Char$__init__impl__fq95zl(125));
  };
  protoOf(JsonObject).r = function () {
    return this.b4n_1.r();
  };
  protoOf(JsonObject).v29 = function (key) {
    return this.b4n_1.q2(key);
  };
  protoOf(JsonObject).q2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return false;
    var tmp = ensureNotNull(key);
    return this.v29(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).qd = function (key) {
    return this.b4n_1.s2(key);
  };
  protoOf(JsonObject).s2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return null;
    var tmp = ensureNotNull(key);
    return this.qd(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).d1 = function () {
    return this.b4n_1.d1();
  };
  protoOf(JsonObject).t2 = function () {
    return this.b4n_1.t2();
  };
  protoOf(JsonObject).u2 = function () {
    return this.b4n_1.u2();
  };
  protoOf(JsonObject).l1 = function () {
    return this.b4n_1.l1();
  };
  function parseLongImpl(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return StringJsonLexer_0(Json$Default$getInstance(), _this__u8e3s4.g3f()).c4n();
  }
  var JsonNull$instance;
  function JsonNull$getInstance() {
    if (JsonNull$instance == null)
      new JsonNull();
    return JsonNull$instance;
  }
  function JsonNull() {
    JsonNull$instance = this;
    JsonPrimitive.call(this);
    this.d4n_1 = 'null';
  }
  protoOf(JsonNull).u4m = function () {
    return false;
  };
  protoOf(JsonNull).g3f = function () {
    return this.d4n_1;
  };
  protoOf(JsonNull).e4n = function () {
    return JsonNullSerializer$getInstance();
  };
  protoOf(JsonNull).dz = function (typeParamsSerializers) {
    return this.e4n();
  };
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.f4n_1 = isString;
    this.g4n_1 = coerceToInlineType;
    this.h4n_1 = toString(body);
    if (!(this.g4n_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!this.g4n_1.xq()) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  protoOf(JsonLiteral).u4m = function () {
    return this.f4n_1;
  };
  protoOf(JsonLiteral).g3f = function () {
    return this.h4n_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.f4n_1) {
      // Inline function 'kotlin.text.buildString' call
      var capacity = this.h4n_1.length + 2 | 0;
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
      printQuoted(this_0, this.h4n_1);
      tmp = this_0.toString();
    } else {
      tmp = this.h4n_1;
    }
    return tmp;
  };
  protoOf(JsonLiteral).t4m = function (builder) {
    if (this.f4n_1) {
      printQuoted(builder, this.h4n_1);
    } else {
      builder.q(this.h4n_1);
    }
  };
  protoOf(JsonLiteral).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof JsonLiteral))
      THROW_CCE();
    if (!(this.f4n_1 === other.f4n_1))
      return false;
    if (!(this.h4n_1 === other.h4n_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.f4n_1);
    result = imul(31, result) + getStringHashCode(this.h4n_1) | 0;
    return result;
  };
  function get_jsonPrimitive(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonPrimitive');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.g3f();
    }
    return tmp;
  }
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, true);
  }
  function error(_this__u8e3s4, element) {
    _init_properties_JsonElement_kt__7cbdc2();
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Element ' + toString(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    var state = properties_initialized_JsonElement_kt_abxy8s;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonElement_kt_abxy8s = 0;
    try {
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject$instance));
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonElement_kt_abxy8s = 2;
      staticInitializationFailure(reason);
    }
  }
  var JsonElementSerializer$instance;
  function JsonElementSerializer$getInstance() {
    if (JsonElementSerializer$instance == null)
      new JsonElementSerializer();
    return JsonElementSerializer$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
    $this$buildSerialDescriptor.cq('JsonPrimitive', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda));
    $this$buildSerialDescriptor.cq('JsonNull', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0));
    $this$buildSerialDescriptor.cq('JsonLiteral', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1));
    $this$buildSerialDescriptor.cq('JsonObject', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2));
    $this$buildSerialDescriptor.cq('JsonArray', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3));
    return Unit$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda() {
    return JsonPrimitiveSerializer$getInstance().i4n_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0() {
    return JsonNullSerializer$getInstance().j4n_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1() {
    return JsonLiteralSerializer$getInstance().k4n_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2() {
    return JsonObjectSerializer$getInstance().l4n_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3() {
    return JsonArraySerializer$getInstance().m4n_1;
  }
  function JsonElementSerializer() {
    JsonElementSerializer$instance = this;
    var tmp = PolymorphicKind$SEALED$getInstance();
    this.n4n_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp, [], JsonElementSerializer$JsonElementSerializer$descriptor$lambda);
  }
  protoOf(JsonElementSerializer).qp = function () {
    return this.n4n_1;
  };
  protoOf(JsonElementSerializer).rp = function (decoder) {
    var input = asJsonDecoder(decoder);
    return input.s4m();
  };
  var JsonPrimitiveSerializer$instance;
  function JsonPrimitiveSerializer$getInstance() {
    if (JsonPrimitiveSerializer$instance == null)
      new JsonPrimitiveSerializer();
    return JsonPrimitiveSerializer$instance;
  }
  function JsonPrimitiveSerializer() {
    JsonPrimitiveSerializer$instance = this;
    this.i4n_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', PrimitiveKind$STRING$getInstance(), []);
  }
  protoOf(JsonPrimitiveSerializer).qp = function () {
    return this.i4n_1;
  };
  protoOf(JsonPrimitiveSerializer).rp = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.s4m();
    if (!(result instanceof JsonPrimitive)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonPrimitive, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.r4m().l4k_1.p4m_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  var JsonArraySerializer$JsonArrayDescriptor$instance;
  function JsonArraySerializer$JsonArrayDescriptor$getInstance() {
    if (JsonArraySerializer$JsonArrayDescriptor$instance == null)
      new JsonArraySerializer$JsonArrayDescriptor();
    return JsonArraySerializer$JsonArrayDescriptor$instance;
  }
  var JsonArraySerializer$instance;
  function JsonArraySerializer$getInstance() {
    if (JsonArraySerializer$instance == null)
      new JsonArraySerializer();
    return JsonArraySerializer$instance;
  }
  function JsonArraySerializer$JsonArrayDescriptor() {
    JsonArraySerializer$JsonArrayDescriptor$instance = this;
    this.o4n_1 = ListSerializer(JsonElementSerializer$getInstance()).qp();
    this.p4n_1 = 'kotlinx.serialization.json.JsonArray';
  }
  protoOf(JsonArraySerializer$JsonArrayDescriptor).vq = function () {
    return this.p4n_1;
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).ar = function (index) {
    return this.o4n_1.ar(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).br = function (name) {
    return this.o4n_1.br(name);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).cr = function (index) {
    return this.o4n_1.cr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).dr = function (index) {
    return this.o4n_1.dr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).er = function (index) {
    return this.o4n_1.er(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).wq = function () {
    return this.o4n_1.wq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).oq = function () {
    return this.o4n_1.oq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).xq = function () {
    return this.o4n_1.xq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).yq = function () {
    return this.o4n_1.yq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).zq = function () {
    return this.o4n_1.zq();
  };
  function JsonArraySerializer() {
    JsonArraySerializer$instance = this;
    this.m4n_1 = JsonArraySerializer$JsonArrayDescriptor$getInstance();
  }
  protoOf(JsonArraySerializer).qp = function () {
    return this.m4n_1;
  };
  protoOf(JsonArraySerializer).rp = function (decoder) {
    verify(decoder);
    return new JsonArray(ListSerializer(JsonElementSerializer$getInstance()).rp(decoder));
  };
  var JsonObjectSerializer$JsonObjectDescriptor$instance;
  function JsonObjectSerializer$JsonObjectDescriptor$getInstance() {
    if (JsonObjectSerializer$JsonObjectDescriptor$instance == null)
      new JsonObjectSerializer$JsonObjectDescriptor();
    return JsonObjectSerializer$JsonObjectDescriptor$instance;
  }
  var JsonObjectSerializer$instance;
  function JsonObjectSerializer$getInstance() {
    if (JsonObjectSerializer$instance == null)
      new JsonObjectSerializer();
    return JsonObjectSerializer$instance;
  }
  function JsonObjectSerializer$JsonObjectDescriptor() {
    JsonObjectSerializer$JsonObjectDescriptor$instance = this;
    this.q4n_1 = MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).qp();
    this.r4n_1 = 'kotlinx.serialization.json.JsonObject';
  }
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).vq = function () {
    return this.r4n_1;
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).ar = function (index) {
    return this.q4n_1.ar(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).br = function (name) {
    return this.q4n_1.br(name);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).cr = function (index) {
    return this.q4n_1.cr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).dr = function (index) {
    return this.q4n_1.dr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).er = function (index) {
    return this.q4n_1.er(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).wq = function () {
    return this.q4n_1.wq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).oq = function () {
    return this.q4n_1.oq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).xq = function () {
    return this.q4n_1.xq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).yq = function () {
    return this.q4n_1.yq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).zq = function () {
    return this.q4n_1.zq();
  };
  function JsonObjectSerializer() {
    JsonObjectSerializer$instance = this;
    this.l4n_1 = JsonObjectSerializer$JsonObjectDescriptor$getInstance();
  }
  protoOf(JsonObjectSerializer).qp = function () {
    return this.l4n_1;
  };
  protoOf(JsonObjectSerializer).rp = function (decoder) {
    verify(decoder);
    return new JsonObject(MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).rp(decoder));
  };
  function defer(deferred) {
    return new defer$1(deferred);
  }
  var JsonNullSerializer$instance;
  function JsonNullSerializer$getInstance() {
    if (JsonNullSerializer$instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer$instance;
  }
  function JsonNullSerializer() {
    JsonNullSerializer$instance = this;
    this.j4n_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', SerialKind$ENUM$getInstance(), []);
  }
  protoOf(JsonNullSerializer).qp = function () {
    return this.j4n_1;
  };
  protoOf(JsonNullSerializer).rp = function (decoder) {
    verify(decoder);
    if (decoder.as()) {
      throw decodingExceptionOf("Expected 'null' literal");
    }
    decoder.bs();
    return JsonNull$getInstance();
  };
  var JsonLiteralSerializer$instance;
  function JsonLiteralSerializer$getInstance() {
    if (JsonLiteralSerializer$instance == null)
      new JsonLiteralSerializer();
    return JsonLiteralSerializer$instance;
  }
  function JsonLiteralSerializer() {
    JsonLiteralSerializer$instance = this;
    this.k4n_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', PrimitiveKind$STRING$getInstance());
  }
  protoOf(JsonLiteralSerializer).qp = function () {
    return this.k4n_1;
  };
  protoOf(JsonLiteralSerializer).rp = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.s4m();
    if (!(result instanceof JsonLiteral)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonLiteral, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.r4m().l4k_1.p4m_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  function asJsonDecoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function verify(decoder) {
    asJsonDecoder(decoder);
  }
  function _no_name_provided_$_get_original__fd135h($this) {
    var tmp0 = $this.s4n_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('original', 1, tmp, _no_name_provided_$defer$o$_get_original_$ref_93zap7(), null);
    return tmp0.n1();
  }
  function _no_name_provided_$defer$o$_get_original_$ref_93zap7() {
    return constructCallableReference(function (p0) {
      return _no_name_provided_$_get_original__fd135h(p0);
    }, 1, 0, 29);
  }
  function defer$1($deferred) {
    this.s4n_1 = lazy($deferred);
  }
  protoOf(defer$1).vq = function () {
    return _no_name_provided_$_get_original__fd135h(this).vq();
  };
  protoOf(defer$1).wq = function () {
    return _no_name_provided_$_get_original__fd135h(this).wq();
  };
  protoOf(defer$1).yq = function () {
    return _no_name_provided_$_get_original__fd135h(this).yq();
  };
  protoOf(defer$1).ar = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).ar(index);
  };
  protoOf(defer$1).br = function (name) {
    return _no_name_provided_$_get_original__fd135h(this).br(name);
  };
  protoOf(defer$1).cr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).cr(index);
  };
  protoOf(defer$1).dr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).dr(index);
  };
  protoOf(defer$1).er = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).er(index);
  };
  function JsonDecodingException(fullMessage, shortMessage, offset, path, input, hint) {
    JsonException.call(this, fullMessage);
    captureStack(this, JsonDecodingException);
    this.u4n_1 = shortMessage;
    this.v4n_1 = offset;
    this.w4n_1 = path;
    this.x4n_1 = input;
    this.y4n_1 = hint;
  }
  function JsonException(message) {
    SerializationException$SerializationException_init_$Init$(message, this);
    captureStack(this, JsonException);
    this.v4m_1 = message;
    delete this.message;
  }
  protoOf(JsonException).e = function () {
    return this.v4m_1;
  };
  function JsonEncodingException(shortMessage, classSerialName, hint) {
    classSerialName = classSerialName === VOID ? null : classSerialName;
    hint = hint === VOID ? null : hint;
    JsonException.call(this, formatEncodingException(shortMessage, hint));
    captureStack(this, JsonEncodingException);
    this.a4o_1 = shortMessage;
    this.b4o_1 = classSerialName;
    this.c4o_1 = hint;
  }
  function JsonElementMarker$readIfAbsent($this, descriptor, index) {
    $this.e4o_1 = (!descriptor.er(index) && descriptor.dr(index).oq());
    return $this.e4o_1;
  }
  function JsonElementMarker$JsonElementMarker$readIfAbsent$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      var tmp0 = p0;
      return JsonElementMarker$readIfAbsent(tmp0, p0_0, p1);
    }, 2, 0, 30, 'readIfAbsent', [p0]);
  }
  function JsonElementMarker(descriptor) {
    this.d4o_1 = new ElementMarker(descriptor, JsonElementMarker$JsonElementMarker$readIfAbsent$ref(this));
    this.e4o_1 = false;
  }
  protoOf(JsonElementMarker).f4o = function (index) {
    this.d4o_1.yw(index);
  };
  protoOf(JsonElementMarker).g4o = function () {
    return this.d4o_1.zw();
  };
  function minify(_this__u8e3s4, offset) {
    offset = offset === VOID ? -1 : offset;
    if (charSequenceLength(_this__u8e3s4) < 200)
      return _this__u8e3s4;
    if (offset === -1) {
      var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
      if (start <= 0)
        return _this__u8e3s4;
      // Inline function 'kotlin.text.substring' call
      var endIndex = charSequenceLength(_this__u8e3s4);
      return '.....' + toString(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
    }
    var start_0 = offset - 30 | 0;
    var end = offset + 30 | 0;
    var prefix = start_0 <= 0 ? '' : '.....';
    var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
    var tmp2 = coerceAtLeast(start_0, 0);
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
    return prefix + toString(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex_0)) + suffix;
  }
  function access$formatDecodingException$tJsonExceptionsKt(offset, shortMessage, path, hint, input) {
    return formatDecodingException(offset, shortMessage, path, hint, input);
  }
  function decodingExceptionOf(shortMessage, hint) {
    hint = hint === VOID ? null : hint;
    return new JsonDecodingException(formatDecodingException(-1, shortMessage, null, hint, null), shortMessage, -1, null, null, hint);
  }
  function formatDecodingException(offset, shortMessage, path, hint, input) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    if (offset >= 0) {
      this_0.q('Unexpected JSON token at offset ' + offset + ': ');
    }
    this_0.q(shortMessage);
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(path == null || isBlank(path))) {
      this_0.q(' at path: ');
      this_0.q(path);
    }
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(hint == null || isBlank(hint))) {
      this_0.q('\n' + hint);
    }
    if (!(input == null)) {
      this_0.q('\nJSON input: ');
      this_0.q(input);
    }
    return this_0.toString();
  }
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.h4o('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.y4k_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingComma = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.i4o(nonFiniteFpMessage(result, null), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.vq() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.wq().toString() + "'"), keyDescriptor.vq(), "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
  }
  function access$nonFiniteFpMessage$tJsonExceptionsKt(value, key) {
    return nonFiniteFpMessage(value, key);
  }
  function decodingExceptionOf_0(_this__u8e3s4, shortMessage, offset, path, hint, input) {
    // Inline function 'kotlinx.serialization.json.internal.ifDebugInput' call
    var tmp;
    if (_this__u8e3s4.x4k_1.p4m_1) {
      tmp = toString(minify(input, offset));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    return new JsonDecodingException(formatDecodingException(offset, shortMessage, path, hint, inputValue), shortMessage, offset, path, inputValue, hint);
  }
  function formatEncodingException(shortMessage, hint) {
    var tmp;
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (hint == null || isBlank(hint)) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    return shortMessage + tmp;
  }
  function nonFiniteFpMessage(value, key) {
    return 'Unexpected special floating-point value ' + toString(value) + (!(key == null) ? ' with key ' + key + '. ' : '. ') + 'By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification.';
  }
  function get_JsonDeserializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonDeserializationNamesKey;
  }
  var JsonDeserializationNamesKey;
  var JsonSerializationNamesKey;
  function ignoreUnknownKeys(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp;
    if (json.l4k_1.z4l_1) {
      tmp = true;
    } else {
      var tmp0 = _this__u8e3s4.zq();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.r();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonIgnoreUnknownKeys) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  }
  function getJsonNameIndex(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    if (decodeCaseInsensitive(json, _this__u8e3s4)) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = name.toLowerCase();
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$0);
    }
    var strategy = namingStrategy(_this__u8e3s4, json);
    if (!(strategy == null))
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
    var index = _this__u8e3s4.br(name);
    if (!(index === -3))
      return index;
    if (!json.l4k_1.j4m_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException$SerializationException_init_$Create$(_this__u8e3s4.vq() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.l4k_1.l4m_1 && equals(descriptor.wq(), SerialKind$ENUM$getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).s2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.wq(), StructureKind$CLASS$getInstance()) ? json.l4k_1.k4m_1 : null;
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.k4o(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap$LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.yq();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        var tmp0 = _this__u8e3s4.cr(i);
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var destination = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonNames) {
            destination.c1(element);
          }
        }
        var tmp0_safe_receiver = singleOrNull(destination);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.l4o_1;
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.collections.forEach' call
          var inductionVariable_0 = 0;
          var last_0 = tmp1_safe_receiver.length;
          while (inductionVariable_0 < last_0) {
            var element_0 = tmp1_safe_receiver[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            if (useLowercaseEnums) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              tmp = element_0.toLowerCase();
            } else {
              tmp = element_0;
            }
            buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
          }
        }
        var tmp_0;
        if (useLowercaseEnums) {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = _this__u8e3s4.ar(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.m4o(_this__u8e3s4, i, _this__u8e3s4.ar(i));
        } else {
          tmp_0 = null;
        }
        var nameToPut = tmp_0;
        if (nameToPut == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
        }
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_1;
    if (builder.r()) {
      tmp_1 = emptyMap();
    } else {
      tmp_1 = builder;
    }
    return tmp_1;
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
    var entity = equals($this_buildDeserializationNamesMap.wq(), SerialKind$ENUM$getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).q2(name)) {
      throw decodingExceptionOf("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.ar(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.ar(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.z2(name, index);
  }
  var properties_initialized_JsonNamesMap_kt_ljpf42;
  function _init_properties_JsonNamesMap_kt__cbbp0k() {
    var state = properties_initialized_JsonNamesMap_kt_ljpf42;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonNamesMap_kt_ljpf42 = 0;
    try {
      JsonDeserializationNamesKey = new DescriptorSchemaCache$Key();
      JsonSerializationNamesKey = new DescriptorSchemaCache$Key();
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonNamesMap_kt_ljpf42 = 2;
      staticInitializationFailure(reason);
    }
  }
  var JsonPath$Tombstone$instance;
  var JsonPath$RedactedKey$instance;
  function JsonPath$Tombstone() {
  }
  function JsonPath$RedactedKey() {
  }
  function JsonPath$resize($this) {
    var newSize = imul($this.r4o_1, 2);
    $this.p4o_1 = copyOf($this.p4o_1, newSize);
    var tmp = 0;
    var tmp_0 = new Int32Array(newSize);
    while (tmp < newSize) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    var newIndices = tmp_0;
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = $this.q4o_1;
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(this_0, newIndices, 0, 0, endIndex);
    $this.q4o_1 = newIndices;
  }
  function JsonPath(configuration) {
    this.n4o_1 = configuration.q4m_1;
    this.o4o_1 = configuration.p4m_1;
    // Inline function 'kotlin.arrayOfNulls' call
    this.p4o_1 = Array(8);
    var tmp = 0;
    var tmp_0 = new Int32Array(8);
    while (tmp < 8) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    this.q4o_1 = tmp_0;
    this.r4o_1 = -1;
  }
  protoOf(JsonPath).s4o = function (sd) {
    this.r4o_1 = this.r4o_1 + 1 | 0;
    var depth = this.r4o_1;
    if (depth >= this.n4o_1) {
      jsonTooNested(this.n4o_1);
    }
    if (depth === this.p4o_1.length) {
      JsonPath$resize(this);
    }
    this.p4o_1[depth] = sd;
  };
  protoOf(JsonPath).t4o = function (index) {
    this.q4o_1[this.r4o_1] = index;
  };
  protoOf(JsonPath).u4o = function (key) {
    var tmp;
    if (!(this.q4o_1[this.r4o_1] === -2)) {
      this.r4o_1 = this.r4o_1 + 1 | 0;
      tmp = this.r4o_1 === this.p4o_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      JsonPath$resize(this);
    }
    this.p4o_1[this.r4o_1] = this.o4o_1 ? key : JsonPath$RedactedKey$instance;
    this.q4o_1[this.r4o_1] = -2;
  };
  protoOf(JsonPath).v4o = function () {
    if (this.q4o_1[this.r4o_1] === -2) {
      this.p4o_1[this.r4o_1] = JsonPath$Tombstone$instance;
    }
  };
  protoOf(JsonPath).w4o = function () {
    var depth = this.r4o_1;
    if (this.q4o_1[depth] === -2) {
      this.q4o_1[depth] = -1;
      this.r4o_1 = this.r4o_1 - 1 | 0;
    }
    if (!(this.r4o_1 === -1)) {
      this.r4o_1 = this.r4o_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).x4o = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    this_0.q('$');
    // Inline function 'kotlin.repeat' call
    var times = this.r4o_1 + 1 | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = this.p4o_1[index];
        if (!(element == null) && isInterface(element, SerialDescriptor)) {
          if (equals(element.wq(), StructureKind$LIST$getInstance())) {
            if (!(this.q4o_1[index] === -1)) {
              this_0.q('[');
              this_0.lc(this.q4o_1[index]);
              this_0.q(']');
            }
          } else {
            var idx = this.q4o_1[index];
            if (idx >= 0) {
              this_0.q('.');
              this_0.q(element.ar(idx));
            }
          }
        } else {
          if (element === JsonPath$RedactedKey$instance) {
            this_0.q('[<debug info disabled>]');
          } else {
            if (!(element === JsonPath$Tombstone$instance)) {
              this_0.q('[');
              this_0.q("'");
              this_0.w(element);
              this_0.q("'");
              this_0.q(']');
            }
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.x4o();
  };
  function JsonSerializersModuleValidator$checkKind($this, descriptor, actualClass) {
    var kind = descriptor.wq();
    var tmp;
    if (kind instanceof PolymorphicKind) {
      tmp = true;
    } else {
      tmp = equals(kind, SerialKind$CONTEXTUAL$getInstance());
    }
    if (tmp) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
    }
    if ($this.y4o_1)
      return Unit$instance;
    if (!$this.z4o_1)
      return Unit$instance;
    var tmp_0;
    var tmp_1;
    if (equals(kind, StructureKind$LIST$getInstance()) || equals(kind, StructureKind$MAP$getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = kind instanceof PrimitiveKind;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = kind instanceof SerialKind$ENUM;
    }
    if (tmp_0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
    }
  }
  function JsonSerializersModuleValidator(configuration) {
    this.y4o_1 = configuration.g4m_1;
    this.z4o_1 = !configuration.o4m_1.equals(ClassDiscriminatorMode$NONE$getInstance());
  }
  protoOf(JsonSerializersModuleValidator).t15 = function (kClass, provider) {
  };
  protoOf(JsonSerializersModuleValidator).w15 = function (baseClass, actualClass, actualSerializer) {
    var descriptor = actualSerializer.qp();
    JsonSerializersModuleValidator$checkKind(this, descriptor, actualClass);
  };
  protoOf(JsonSerializersModuleValidator).x15 = function (baseClass, defaultSerializerProvider) {
  };
  protoOf(JsonSerializersModuleValidator).y15 = function (baseClass, defaultDeserializerProvider) {
  };
  function JsonTreeReader$readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.a4p_1.f4p(6);
    if ($this.a4p_1.g4p() === 4) {
      $this.a4p_1.i4o('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap$LinkedHashMap_init_$Create$();
    $l$loop: while ($this.a4p_1.h4p()) {
      var key = $this.b4p_1 ? $this.a4p_1.j4p() : $this.a4p_1.i4p();
      $this.a4p_1.f4p(5);
      var element = $this.k4p();
      // Inline function 'kotlin.collections.set' call
      result.z2(key, element);
      lastToken = $this.a4p_1.l4p();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.a4p_1.i4o('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.a4p_1.f4p(7);
    } else if (lastToken === 4) {
      if (!$this.c4p_1) {
        invalidTrailingComma($this.a4p_1);
      }
      $this.a4p_1.f4p(7);
    }
    return new JsonObject(result);
  }
  function JsonTreeReader$readObject_0($this, $receiver, $completion) {
    return (new JsonTreeReader$$readObjectCOROUTINE$($this, $receiver, $completion)).y8();
  }
  function JsonTreeReader$readArray($this) {
    var lastToken = $this.a4p_1.l4p();
    if ($this.a4p_1.g4p() === 4) {
      $this.a4p_1.i4o('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    $l$loop: while ($this.a4p_1.h4p()) {
      var element = $this.k4p();
      result.c1(element);
      lastToken = $this.a4p_1.l4p();
      if (!(lastToken === 4)) {
        var tmp0 = $this.a4p_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition = lastToken === 9;
        var position = tmp0.y4k_1;
        if (!condition) {
          var tmp$ret$2 = 'Expected end of the array or comma';
          tmp0.i4o(tmp$ret$2, position);
        }
        break $l$loop;
      }
    }
    if (lastToken === 8) {
      $this.a4p_1.f4p(9);
    } else if (lastToken === 4) {
      if (!$this.c4p_1) {
        invalidTrailingComma($this.a4p_1, 'array');
      }
      $this.a4p_1.f4p(9);
    }
    return new JsonArray(result);
  }
  function JsonTreeReader$readValue($this, isString) {
    var tmp;
    if ($this.b4p_1 || !isString) {
      tmp = $this.a4p_1.j4p();
    } else {
      tmp = $this.a4p_1.i4p();
    }
    var string = tmp;
    if (!isString && string === 'null')
      return JsonNull$getInstance();
    return new JsonLiteral(string, isString);
  }
  function JsonTreeReader$readDeepRecursive($this) {
    return invoke(new DeepRecursiveFunction(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit$instance);
  }
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
    this.i4q_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).n4q = function ($this$DeepRecursiveFunction, it, $completion) {
    return this.o4q($this$DeepRecursiveFunction, it, $completion).y8();
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).k9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof DeepRecursiveScope ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.n4q(tmp_0, tmp_1 instanceof Unit ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            var tmp0_subject = this.i4q_1.a4p_1.g4p();
            if (tmp0_subject === 1) {
              this.l4q_1 = JsonTreeReader$readValue(this.i4q_1, true);
              this.q8_1 = 2;
              continue $sm;
            } else {
              if (tmp0_subject === 0) {
                this.l4q_1 = JsonTreeReader$readValue(this.i4q_1, false);
                this.q8_1 = 2;
                continue $sm;
              } else {
                if (tmp0_subject === 6) {
                  this.m4q_1 = this.i4q_1;
                  this.m4q_1.e4p_1 = this.m4q_1.e4p_1 + 1 | 0;
                  if (this.m4q_1.e4p_1 >= this.m4q_1.d4p_1) {
                    jsonTooNested(this.m4q_1.d4p_1);
                  }
                  this.q8_1 = 1;
                  suspendResult = JsonTreeReader$readObject_0(this.i4q_1, this.j4q_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject === 8) {
                    var this_0 = this.i4q_1;
                    this_0.e4p_1 = this_0.e4p_1 + 1 | 0;
                    if (this_0.e4p_1 >= this_0.d4p_1) {
                      jsonTooNested(this_0.d4p_1);
                    }
                    var result = JsonTreeReader$readArray(this.i4q_1);
                    this_0.e4p_1 = this_0.e4p_1 - 1 | 0;
                    this.l4q_1 = result;
                    this.q8_1 = 2;
                    continue $sm;
                  } else {
                    this.i4q_1.a4p_1.i4o("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            var result_0 = suspendResult;
            this.m4q_1.e4p_1 = this.m4q_1.e4p_1 - 1 | 0;
            this.l4q_1 = result_0;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            return this.l4q_1;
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
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).o4q = function ($this$DeepRecursiveFunction, it, completion) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this.i4q_1, completion);
    i.j4q_1 = $this$DeepRecursiveFunction;
    i.k4q_1 = it;
    return i;
  };
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$DeepRecursiveFunction, it, $completion) {
      return i.n4q($this$DeepRecursiveFunction, it, $completion);
    }, 2);
  }
  function JsonTreeReader$$readObjectCOROUTINE$(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.u4p_1 = _this__u8e3s4;
    this.v4p_1 = _this__u8e3s4_0;
  }
  protoOf(JsonTreeReader$$readObjectCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            this.x4p_1 = this.u4p_1;
            this.y4p_1 = this.x4p_1.a4p_1.f4p(6);
            if (this.x4p_1.a4p_1.g4p() === 4) {
              this.x4p_1.a4p_1.i4o('Unexpected leading comma');
            }

            this.w4p_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!this.x4p_1.a4p_1.h4p()) {
              this.q8_1 = 4;
              continue $sm;
            }

            this.z4p_1 = this.x4p_1.b4p_1 ? this.x4p_1.a4p_1.j4p() : this.x4p_1.a4p_1.i4p();
            this.x4p_1.a4p_1.f4p(5);
            this.q8_1 = 2;
            suspendResult = this.v4p_1.in(Unit$instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var tmp0 = this.w4p_1;
            var key = this.z4p_1;
            tmp0.z2(key, element);
            this.y4p_1 = this.x4p_1.a4p_1.l4p();
            var tmp0_subject = this.y4p_1;
            if (tmp0_subject === 4) {
              this.q8_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.q8_1 = 4;
                continue $sm;
              } else {
                this.x4p_1.a4p_1.i4o('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.q8_1 = 1;
            continue $sm;
          case 4:
            if (this.y4p_1 === 6) {
              this.x4p_1.a4p_1.f4p(7);
            } else if (this.y4p_1 === 4) {
              if (!this.x4p_1.c4p_1) {
                invalidTrailingComma(this.x4p_1.a4p_1);
              }
              this.x4p_1.a4p_1.f4p(7);
            }

            return new JsonObject(this.w4p_1);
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
  function JsonTreeReader(configuration, lexer) {
    this.a4p_1 = lexer;
    this.b4p_1 = configuration.a4m_1;
    this.c4p_1 = configuration.m4m_1;
    this.d4p_1 = configuration.q4m_1;
    this.e4p_1 = this.a4p_1.z4k_1.r4o_1;
  }
  protoOf(JsonTreeReader).k4p = function () {
    var token = this.a4p_1.g4p();
    var tmp;
    if (token === 1) {
      tmp = JsonTreeReader$readValue(this, true);
    } else if (token === 0) {
      tmp = JsonTreeReader$readValue(this, false);
    } else if (token === 6) {
      this.e4p_1 = this.e4p_1 + 1 | 0;
      if (this.e4p_1 >= this.d4p_1) {
        jsonTooNested(this.d4p_1);
      }
      var result;
      if (this.e4p_1 === 200) {
        this.e4p_1 = this.e4p_1 - 1 | 0;
        result = JsonTreeReader$readDeepRecursive(this);
      } else {
        result = JsonTreeReader$readObject(this);
        this.e4p_1 = this.e4p_1 - 1 | 0;
      }
      tmp = result;
    } else if (token === 8) {
      // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.withDepthControl' call
      this.e4p_1 = this.e4p_1 + 1 | 0;
      if (this.e4p_1 >= this.d4p_1) {
        jsonTooNested(this.d4p_1);
      }
      var result_0 = JsonTreeReader$readArray(this);
      this.e4p_1 = this.e4p_1 - 1 | 0;
      tmp = result_0;
    } else {
      this.a4p_1.i4o('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function jsonTooNested(maxStackDepth) {
    throw decodingExceptionOf('Json input is too nested and may be impossible to parse without stack overflow.', 'Current nesting limit is ' + maxStackDepth + ". To adjust it, use 'maxNestingDepth' in 'Json {}' builder.");
  }
  var LexerMode$static_init_state;
  function LexerMode$static_init() {
    var state = LexerMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LexerMode);
    }
    LexerMode$static_init_state = 0;
    try {
      LexerMode$OBJ$instance = new LexerMode('OBJ', 0, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$LIST$instance = new LexerMode('LIST', 1, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
      LexerMode$MAP$instance = new LexerMode('MAP', 2, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$POLY_OBJ$instance = new LexerMode('POLY_OBJ', 3, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
    } catch ($p) {
      var reason = $p;
      LexerMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LexerMode$OBJ$instance;
  var LexerMode$LIST$instance;
  var LexerMode$MAP$instance;
  var LexerMode$POLY_OBJ$instance;
  function LexerMode$OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$OBJ$instance;
  }
  function LexerMode$LIST$getInstance() {
    LexerMode$static_init();
    return LexerMode$LIST$instance;
  }
  function LexerMode$MAP$getInstance() {
    LexerMode$static_init();
    return LexerMode$MAP$instance;
  }
  function LexerMode$POLY_OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$POLY_OBJ$instance;
  }
  function LexerMode(name, ordinal, begin, end) {
    Enum.call(this, name, ordinal);
    this.r4q_1 = begin;
    this.s4q_1 = end;
  }
  function modeFor(_this__u8e3s4, desc) {
    var tmp0_subject = desc.wq();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = LexerMode$POLY_OBJ$getInstance();
    } else {
      if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
        tmp = LexerMode$LIST$getInstance();
      } else {
        if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.dr(0), _this__u8e3s4.et());
          var keyKind = keyDescriptor.wq();
          var tmp_0;
          var tmp_1;
          if (keyKind instanceof PrimitiveKind) {
            tmp_1 = true;
          } else {
            tmp_1 = equals(keyKind, SerialKind$ENUM$getInstance());
          }
          if (tmp_1) {
            tmp_0 = LexerMode$MAP$getInstance();
          } else {
            if (_this__u8e3s4.l4k_1.b4m_1) {
              tmp_0 = LexerMode$LIST$getInstance();
            } else {
              throw InvalidKeyKindException(keyDescriptor);
            }
          }
          tmp = tmp_0;
        } else {
          tmp = LexerMode$OBJ$getInstance();
        }
      }
    }
    return tmp;
  }
  function carrierDescriptor(_this__u8e3s4, module_0) {
    var tmp;
    if (equals(_this__u8e3s4.wq(), SerialKind$CONTEXTUAL$getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.xq()) {
      tmp = carrierDescriptor(_this__u8e3s4.dr(0), module_0);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function classDiscriminator(_this__u8e3s4, json) {
    var _iterator__ex2g4s = _this__u8e3s4.zq().t();
    while (_iterator__ex2g4s.u()) {
      var annotation = _iterator__ex2g4s.v();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.t4q_1;
    }
    return json.l4k_1.h4m_1;
  }
  function DescriptorSchemaCache$Key() {
  }
  function DescriptorSchemaCache() {
    this.j4o_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).u4q = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.j4o_1;
    var value_0 = this_0.s2(descriptor);
    var tmp;
    if (value_0 == null) {
      var answer = createMapForCache(2);
      this_0.z2(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var tmp0 = tmp;
    var tmp2 = key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE();
    // Inline function 'kotlin.collections.set' call
    var value_1 = !(value == null) ? value : THROW_CCE();
    tmp0.z2(tmp2, value_1);
  };
  protoOf(DescriptorSchemaCache).k4o = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.v4q(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.u4q(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).v4q = function (descriptor, key) {
    var tmp0_safe_receiver = this.j4o_1.s2(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.s2(key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) && !(tmp_0 == null) ? tmp_0 : null;
  };
  var StreamingJsonDecoder$static_init_state;
  function StreamingJsonDecoder$static_init() {
    var state = StreamingJsonDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StreamingJsonDecoder);
    }
    StreamingJsonDecoder$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      StreamingJsonDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StreamingJsonDecoder$DiscriminatorHolder(discriminatorToSkip) {
    this.w4q_1 = discriminatorToSkip;
  }
  function StreamingJsonDecoder$trySkip($this, $receiver, unknownKey) {
    if ($receiver == null)
      return false;
    if ($receiver.w4q_1 === unknownKey) {
      $receiver.w4q_1 = null;
      return true;
    }
    return false;
  }
  function StreamingJsonDecoder$skipLeftoverElements($this, descriptor) {
    while (!($this.gt(descriptor) === -1)) {
    }
  }
  function StreamingJsonDecoder$checkLeadingComma($this) {
    if ($this.r4k_1.g4p() === 4) {
      $this.r4k_1.i4o('Unexpected leading comma');
    }
  }
  function StreamingJsonDecoder$decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.t4k_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.t4k_1 === -1)) {
        hasComma = $this.r4k_1.y4q();
      }
    } else {
      $this.r4k_1.x4q(Char$__init__impl__fq95zl(58));
    }
    var tmp;
    if ($this.r4k_1.h4p()) {
      if (decodingKey) {
        if ($this.t4k_1 === -1) {
          var tmp0 = $this.r4k_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition = !hasComma;
          var position = tmp0.y4k_1;
          if (!condition) {
            var tmp$ret$1 = 'Unexpected leading comma';
            tmp0.i4o(tmp$ret$1, position);
          }
        } else {
          var tmp0_0 = $this.r4k_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition_0 = hasComma;
          var position_0 = tmp0_0.y4k_1;
          if (!condition_0) {
            var tmp$ret$3 = 'Expected comma after the key-value pair';
            tmp0_0.i4o(tmp$ret$3, position_0);
          }
        }
      }
      $this.t4k_1 = $this.t4k_1 + 1 | 0;
      tmp = $this.t4k_1;
    } else {
      if (hasComma && !$this.p4k_1.l4k_1.m4m_1) {
        invalidTrailingComma($this.r4k_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$coerceInputValue($this, descriptor, index) {
    var tmp0 = $this.p4k_1;
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.er(index);
      var elementDescriptor = descriptor.dr(index);
      var tmp;
      if (isOptional && !elementDescriptor.oq()) {
        tmp = $this.r4k_1.z4q(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.wq(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.oq()) {
          tmp_0 = $this.r4k_1.z4q(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_elvis_lhs = $this.r4k_1.a4r($this.v4k_1.a4m_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.l4k_1.d4m_1 && elementDescriptor.oq();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          $this.r4k_1.i4p();
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function StreamingJsonDecoder$decodeObjectIndex($this, descriptor) {
    var hasComma = $this.r4k_1.y4q();
    while ($this.r4k_1.h4p()) {
      hasComma = false;
      var key = StreamingJsonDecoder$decodeStringKey($this);
      $this.r4k_1.x4q(Char$__init__impl__fq95zl(58));
      var index = getJsonNameIndex(descriptor, $this.p4k_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.v4k_1.f4m_1 && StreamingJsonDecoder$coerceInputValue($this, descriptor, index)) {
          hasComma = $this.r4k_1.y4q();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.w4k_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.f4o(index);
          }
          return index;
        }
        tmp = tmp_0;
      } else {
        tmp = true;
      }
      var isUnknown = tmp;
      if (isUnknown) {
        hasComma = StreamingJsonDecoder$handleUnknown($this, descriptor, key);
      }
    }
    if (hasComma && !$this.p4k_1.l4k_1.m4m_1) {
      invalidTrailingComma($this.r4k_1);
    }
    var tmp1_safe_receiver = $this.w4k_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.g4o();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function StreamingJsonDecoder$handleUnknown($this, descriptor, key) {
    if (ignoreUnknownKeys(descriptor, $this.p4k_1) || StreamingJsonDecoder$trySkip($this, $this.u4k_1, key)) {
      $this.r4k_1.c4r($this.v4k_1.a4m_1);
    } else {
      $this.r4k_1.z4k_1.w4o();
      $this.r4k_1.b4r(key);
    }
    return $this.r4k_1.y4q();
  }
  function StreamingJsonDecoder$decodeListIndex($this) {
    var hasComma = $this.r4k_1.y4q();
    var tmp;
    if ($this.r4k_1.h4p()) {
      if (!($this.t4k_1 === -1) && !hasComma) {
        $this.r4k_1.i4o('Expected end of the array or comma');
      }
      $this.t4k_1 = $this.t4k_1 + 1 | 0;
      tmp = $this.t4k_1;
    } else {
      if (hasComma && !$this.p4k_1.l4k_1.m4m_1) {
        invalidTrailingComma($this.r4k_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$decodeStringKey($this) {
    var tmp;
    if ($this.v4k_1.a4m_1) {
      tmp = $this.r4k_1.e4r();
    } else {
      tmp = $this.r4k_1.d4r();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    StreamingJsonDecoder$static_init();
    AbstractDecoder.call(this);
    this.p4k_1 = json;
    this.q4k_1 = mode;
    this.r4k_1 = lexer;
    this.s4k_1 = this.p4k_1.et();
    this.t4k_1 = -1;
    this.u4k_1 = discriminatorHolder;
    this.v4k_1 = this.p4k_1.l4k_1;
    this.w4k_1 = this.v4k_1.d4m_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).r4m = function () {
    return this.p4k_1;
  };
  protoOf(StreamingJsonDecoder).et = function () {
    return this.s4k_1;
  };
  protoOf(StreamingJsonDecoder).s4m = function () {
    return (new JsonTreeReader(this.p4k_1.l4k_1, this.r4k_1)).k4p();
  };
  protoOf(StreamingJsonDecoder).os = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.p4k_1.l4k_1.g4m_1;
      }
      if (tmp) {
        return deserializer.rp(this);
      }
      var discriminator = classDiscriminator(deserializer.qp(), this.p4k_1);
      var tmp0_elvis_lhs = this.r4k_1.f4r(discriminator, this.v4k_1.a4m_1);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        var tmp2 = isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE();
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
          var tmp_1;
          if (!(tmp2 instanceof AbstractPolymorphicSerializer)) {
            tmp_1 = true;
          } else {
            tmp_1 = this.r4m().l4k_1.g4m_1;
          }
          if (tmp_1) {
            tmp$ret$0 = tmp2.rp(this);
            break $l$block;
          }
          var discriminator_0 = classDiscriminator(tmp2.qp(), this.r4m());
          var tmp2_0 = this.s4m();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName = tmp2.qp().vq();
          if (!(tmp2_0 instanceof JsonObject)) {
            var tmp2_1 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2_0).o() + ' as the serialized body of ' + serialName;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path = this.r4k_1.z4k_1.x4o();
            var tmp_2;
            if (this.r4m().l4k_1.p4m_1) {
              var tmp$ret$6 = toString(tmp2_0);
              tmp_2 = toString(minify(tmp$ret$6));
            } else {
              tmp_2 = null;
            }
            var inputValue = tmp_2;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path, null, inputValue), tmp2_1, -1, path, inputValue, null);
          }
          var jsonTree = tmp2_0;
          var tmp0_safe_receiver = jsonTree.qd(discriminator_0);
          var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
          var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
          var tmp_3;
          try {
            tmp_3 = findPolymorphicSerializer(tmp2, this, type);
          } catch ($p) {
            if ($p instanceof SerializationException) {
              var it = $p;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var shortMessage = ensureNotNull(it.message);
              var tmp_4;
              if (this.r4m().l4k_1.p4m_1) {
                var tmp$ret$10 = jsonTree.toString();
                tmp_4 = toString(minify(tmp$ret$10));
              } else {
                tmp_4 = null;
              }
              var inputValue_0 = tmp_4;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
            } else {
              throw $p;
            }
          }
          var tmp_5 = tmp_3;
          var actualSerializer = isInterface(tmp_5, DeserializationStrategy) ? tmp_5 : THROW_CCE();
          tmp$ret$0 = readPolymorphicJson(this.r4m(), discriminator_0, jsonTree, actualSerializer);
        }
        return tmp$ret$0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var type_0 = tmp_0;
      var tmp_6;
      try {
        tmp_6 = findPolymorphicSerializer(deserializer, this, type_0);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof SerializationException) {
          var it_0 = $p_0;
          var message = removeSuffix(substringBefore(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10)), '.');
          var hint = substringAfter(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10), '');
          this.r4k_1.i4o(message, VOID, hint);
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp_8 = tmp_6;
      var actualSerializer_0 = isInterface(tmp_8, DeserializationStrategy) ? tmp_8 : THROW_CCE();
      this.u4k_1 = new StreamingJsonDecoder$DiscriminatorHolder(discriminator);
      return actualSerializer_0.rp(this);
    } catch ($p_1) {
      if ($p_1 instanceof MissingFieldException) {
        var e = $p_1;
        if (contains_0(ensureNotNull(e.message), 'at path'))
          throw e;
        throw missingFieldExceptionWithNewMessage(e, plus(e.message, ' at path: ') + this.r4k_1.z4k_1.x4o());
      } else {
        throw $p_1;
      }
    }
  };
  protoOf(StreamingJsonDecoder).ps = function (descriptor) {
    var newMode = modeFor(this.p4k_1, descriptor);
    this.r4k_1.z4k_1.s4o(descriptor);
    this.r4k_1.x4q(newMode.r4q_1);
    StreamingJsonDecoder$checkLeadingComma(this);
    switch (newMode.a1_1) {
      case 1:
      case 2:
      case 3:
        var tmp = new StreamingJsonDecoder(this.p4k_1, newMode, this.r4k_1, descriptor, this.u4k_1);
        break;
      default:
        var tmp_0;
        if (this.q4k_1.equals(newMode) && this.p4k_1.l4k_1.d4m_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.p4k_1, newMode, this.r4k_1, descriptor, this.u4k_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).qs = function (descriptor) {
    if (descriptor.yq() === 0 && ignoreUnknownKeys(descriptor, this.p4k_1)) {
      StreamingJsonDecoder$skipLeftoverElements(this, descriptor);
    }
    if (this.r4k_1.y4q() && !this.p4k_1.l4k_1.m4m_1) {
      invalidTrailingComma(this.r4k_1, '');
    }
    this.r4k_1.x4q(this.q4k_1.s4q_1);
    this.r4k_1.z4k_1.w4o();
  };
  protoOf(StreamingJsonDecoder).as = function () {
    var tmp;
    var tmp0_safe_receiver = this.w4k_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.e4o_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.r4k_1.g4r();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).bs = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).bt = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.q4k_1.equals(LexerMode$MAP$getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.r4k_1.z4k_1.v4o();
    }
    var value = protoOf(AbstractDecoder).bt.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.r4k_1.z4k_1.u4o(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).gt = function (descriptor) {
    var index;
    switch (this.q4k_1.a1_1) {
      case 0:
        index = StreamingJsonDecoder$decodeObjectIndex(this, descriptor);
        break;
      case 2:
        index = StreamingJsonDecoder$decodeMapIndex(this);
        break;
      default:
        index = StreamingJsonDecoder$decodeListIndex(this);
        break;
    }
    if (!this.q4k_1.equals(LexerMode$MAP$getInstance())) {
      this.r4k_1.z4k_1.t4o(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).cs = function () {
    return this.r4k_1.h4r();
  };
  protoOf(StreamingJsonDecoder).ds = function () {
    var value = this.r4k_1.i4r();
    if (!equalsLong(value, fromInt(convertToByte(value)))) {
      this.r4k_1.i4o("Failed to parse byte for input '" + value.toString() + "'");
    }
    return convertToByte(value);
  };
  protoOf(StreamingJsonDecoder).es = function () {
    var value = this.r4k_1.i4r();
    if (!equalsLong(value, fromInt(convertToShort(value)))) {
      this.r4k_1.i4o("Failed to parse short for input '" + value.toString() + "'");
    }
    return convertToShort(value);
  };
  protoOf(StreamingJsonDecoder).fs = function () {
    var value = this.r4k_1.i4r();
    if (!equalsLong(value, fromInt(convertToInt(value)))) {
      this.r4k_1.i4o("Failed to parse int for input '" + value.toString() + "'");
    }
    return convertToInt(value);
  };
  protoOf(StreamingJsonDecoder).gs = function () {
    return this.r4k_1.i4r();
  };
  protoOf(StreamingJsonDecoder).hs = function () {
    var tmp0 = this.r4k_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.j4p();
      try {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.i4o("Failed to parse type '" + 'float' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.p4k_1.l4k_1.i4m_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.r4k_1, result);
  };
  protoOf(StreamingJsonDecoder).is = function () {
    var tmp0 = this.r4k_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.j4p();
      try {
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.i4o("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.p4k_1.l4k_1.i4m_1;
    if (specialFp || isFinite_0(result))
      return result;
    throwInvalidFloatingPointDecoded(this.r4k_1, result);
  };
  protoOf(StreamingJsonDecoder).js = function () {
    var string = this.r4k_1.j4p();
    if (!(string.length === 1)) {
      this.r4k_1.i4o("Expected single char, but got '" + string + "'");
    }
    return charCodeAt(string, 0);
  };
  protoOf(StreamingJsonDecoder).ks = function () {
    var tmp;
    if (this.v4k_1.a4m_1) {
      tmp = this.r4k_1.e4r();
    } else {
      tmp = this.r4k_1.i4p();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ms = function (descriptor) {
    return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.r4k_1, this.p4k_1) : protoOf(AbstractDecoder).ms.call(this, descriptor);
  };
  protoOf(StreamingJsonDecoder).ls = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.p4k_1, this.ks(), ' at path ' + this.r4k_1.z4k_1.x4o());
  };
  var JsonDecoderForUnsignedTypes$static_init_state;
  function JsonDecoderForUnsignedTypes$static_init() {
    var state = JsonDecoderForUnsignedTypes$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonDecoderForUnsignedTypes);
    }
    JsonDecoderForUnsignedTypes$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonDecoderForUnsignedTypes$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonDecoderForUnsignedTypes(lexer, json) {
    JsonDecoderForUnsignedTypes$static_init();
    AbstractDecoder.call(this);
    this.j4r_1 = lexer;
    this.k4r_1 = json.et();
  }
  protoOf(JsonDecoderForUnsignedTypes).et = function () {
    return this.k4r_1;
  };
  protoOf(JsonDecoderForUnsignedTypes).gt = function (descriptor) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(JsonDecoderForUnsignedTypes).fs = function () {
    var tmp0 = this.j4r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.j4p();
      try {
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = toUInt(input);
        tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.i4o("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).gs = function () {
    var tmp0 = this.j4r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.j4p();
      try {
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = toULong(input);
        tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.i4o("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).ds = function () {
    var tmp0 = this.j4r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.j4p();
      try {
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = toUByte(input);
        tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.i4o("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).es = function () {
    var tmp0 = this.j4r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.j4p();
      try {
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = toUShort(input);
        tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.i4o("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  function get_unsignedNumberDescriptors() {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return unsignedNumberDescriptors;
  }
  var unsignedNumberDescriptors;
  function get_isUnsignedNumber(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.xq() && get_unsignedNumberDescriptors().j2(_this__u8e3s4);
  }
  var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
  function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
    var state = properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 0;
    try {
      unsignedNumberDescriptors = setOf([serializer_0(UInt$Companion$getInstance()).qp(), serializer_1(ULong$Companion$getInstance()).qp(), serializer_2(UByte$Companion$getInstance()).qp(), serializer_3(UShort$Companion$getInstance()).qp()]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ESCAPE_STRINGS() {
    _init_properties_StringOps_kt__fcy1db();
    return ESCAPE_STRINGS;
  }
  var ESCAPE_STRINGS;
  var ESCAPE_MARKERS;
  function toBooleanStrictOrNull(_this__u8e3s4) {
    _init_properties_StringOps_kt__fcy1db();
    return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
  }
  function printQuoted(_this__u8e3s4, value) {
    _init_properties_StringOps_kt__fcy1db();
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
    var lastPos = 0;
    var inductionVariable = 0;
    var last = value.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charCodeAt(value, i);
        var c = Char$toInt_impl_972ymf(this_0);
        if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
          _this__u8e3s4.ic(value, lastPos, i);
          _this__u8e3s4.q(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable < last);
    if (!(lastPos === 0)) {
      _this__u8e3s4.ic(value, lastPos, value.length);
    } else {
      _this__u8e3s4.q(value);
    }
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
  }
  function toHexChar(i) {
    _init_properties_StringOps_kt__fcy1db();
    var d = i & 15;
    var tmp;
    if (d < 10) {
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
      tmp = numberToChar(d + tmp$ret$0 | 0);
    } else {
      var tmp_0 = d - 10 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      var tmp$ret$1 = Char$toInt_impl_972ymf(this_1);
      tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
    }
    return tmp;
  }
  var properties_initialized_StringOps_kt_wzaea7;
  function _init_properties_StringOps_kt__fcy1db() {
    var state = properties_initialized_StringOps_kt_wzaea7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StringOps_kt_wzaea7 = 0;
    try {
      // Inline function 'kotlin.arrayOfNulls' call
      // Inline function 'kotlin.apply' call
      var this_0 = Array(93);
      var inductionVariable = 0;
      if (inductionVariable <= 31)
        do {
          var c = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c1 = toHexChar(c >> 12);
          var c2 = toHexChar(c >> 8);
          var c3 = toHexChar(c >> 4);
          var c4 = toHexChar(c);
          this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
        }
         while (inductionVariable <= 31);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(34);
      this_0[Char$toInt_impl_972ymf(this_1)] = '\\"';
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(92);
      this_0[Char$toInt_impl_972ymf(this_2)] = '\\\\';
      // Inline function 'kotlin.code' call
      var this_3 = Char$__init__impl__fq95zl(9);
      this_0[Char$toInt_impl_972ymf(this_3)] = '\\t';
      // Inline function 'kotlin.code' call
      var this_4 = Char$__init__impl__fq95zl(8);
      this_0[Char$toInt_impl_972ymf(this_4)] = '\\b';
      // Inline function 'kotlin.code' call
      var this_5 = Char$__init__impl__fq95zl(10);
      this_0[Char$toInt_impl_972ymf(this_5)] = '\\n';
      // Inline function 'kotlin.code' call
      var this_6 = Char$__init__impl__fq95zl(13);
      this_0[Char$toInt_impl_972ymf(this_6)] = '\\r';
      this_0[12] = '\\f';
      ESCAPE_STRINGS = this_0;
      // Inline function 'kotlin.apply' call
      var this_7 = new Int8Array(128);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 31)
        do {
          var c_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this_7[c_0] = 1;
        }
         while (inductionVariable_0 <= 31);
      // Inline function 'kotlin.code' call
      var this_8 = Char$__init__impl__fq95zl(34);
      var tmp = Char$toInt_impl_972ymf(this_8);
      // Inline function 'kotlin.code' call
      var this_9 = Char$__init__impl__fq95zl(34);
      var tmp$ret$3 = Char$toInt_impl_972ymf(this_9);
      this_7[tmp] = toByte(tmp$ret$3);
      // Inline function 'kotlin.code' call
      var this_10 = Char$__init__impl__fq95zl(92);
      var tmp_0 = Char$toInt_impl_972ymf(this_10);
      // Inline function 'kotlin.code' call
      var this_11 = Char$__init__impl__fq95zl(92);
      var tmp$ret$5 = Char$toInt_impl_972ymf(this_11);
      this_7[tmp_0] = toByte(tmp$ret$5);
      // Inline function 'kotlin.code' call
      var this_12 = Char$__init__impl__fq95zl(9);
      var tmp_1 = Char$toInt_impl_972ymf(this_12);
      // Inline function 'kotlin.code' call
      var this_13 = Char$__init__impl__fq95zl(116);
      var tmp$ret$7 = Char$toInt_impl_972ymf(this_13);
      this_7[tmp_1] = toByte(tmp$ret$7);
      // Inline function 'kotlin.code' call
      var this_14 = Char$__init__impl__fq95zl(8);
      var tmp_2 = Char$toInt_impl_972ymf(this_14);
      // Inline function 'kotlin.code' call
      var this_15 = Char$__init__impl__fq95zl(98);
      var tmp$ret$9 = Char$toInt_impl_972ymf(this_15);
      this_7[tmp_2] = toByte(tmp$ret$9);
      // Inline function 'kotlin.code' call
      var this_16 = Char$__init__impl__fq95zl(10);
      var tmp_3 = Char$toInt_impl_972ymf(this_16);
      // Inline function 'kotlin.code' call
      var this_17 = Char$__init__impl__fq95zl(110);
      var tmp$ret$11 = Char$toInt_impl_972ymf(this_17);
      this_7[tmp_3] = toByte(tmp$ret$11);
      // Inline function 'kotlin.code' call
      var this_18 = Char$__init__impl__fq95zl(13);
      var tmp_4 = Char$toInt_impl_972ymf(this_18);
      // Inline function 'kotlin.code' call
      var this_19 = Char$__init__impl__fq95zl(114);
      var tmp$ret$13 = Char$toInt_impl_972ymf(this_19);
      this_7[tmp_4] = toByte(tmp$ret$13);
      // Inline function 'kotlin.code' call
      var this_20 = Char$__init__impl__fq95zl(102);
      var tmp$ret$14 = Char$toInt_impl_972ymf(this_20);
      this_7[12] = toByte(tmp$ret$14);
      ESCAPE_MARKERS = this_7;
    } catch ($p) {
      var reason = $p;
      properties_initialized_StringOps_kt_wzaea7 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    var descriptor = deserializer.qp();
    return (new JsonTreeDecoder(_this__u8e3s4, element, descriptor, discriminator, descriptor)).os(deserializer);
  }
  var AbstractJsonTreeDecoder$static_init_state;
  function AbstractJsonTreeDecoder$static_init() {
    var state = AbstractJsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractJsonTreeDecoder);
    }
    AbstractJsonTreeDecoder$static_init_state = 0;
    try {
      NamedValueDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractJsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractJsonTreeDecoder$unparsedPrimitive($this, literal, primitive, tag) {
    var type = startsWith(primitive, 'i') ? 'an ' + primitive : 'a ' + primitive;
    var tmp2 = "Failed to parse literal '" + literal.toString() + "' as " + type + ' value';
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var path = $this.r4r(tag);
    var tmp;
    if ($this.r4m().l4k_1.p4m_1) {
      var tmp$ret$3 = toString($this.s4r());
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
  }
  function AbstractJsonTreeDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    AbstractJsonTreeDecoder$static_init();
    NamedValueDecoder.call(this);
    this.n4r_1 = json;
    this.o4r_1 = value;
    this.p4r_1 = polymorphicDiscriminator;
    this.q4r_1 = this.r4m().l4k_1;
  }
  protoOf(AbstractJsonTreeDecoder).r4m = function () {
    return this.n4r_1;
  };
  protoOf(AbstractJsonTreeDecoder).n1 = function () {
    return this.o4r_1;
  };
  protoOf(AbstractJsonTreeDecoder).et = function () {
    return this.r4m().et();
  };
  protoOf(AbstractJsonTreeDecoder).s4r = function () {
    var tmp0_safe_receiver = this.v13();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = this.t4r(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.n1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).r4r = function (currentTag) {
    return this.x13() + ('.' + currentTag);
  };
  protoOf(AbstractJsonTreeDecoder).s4m = function () {
    return this.s4r();
  };
  protoOf(AbstractJsonTreeDecoder).os = function (deserializer) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.r4m().l4k_1.g4m_1;
      }
      if (tmp) {
        tmp$ret$0 = deserializer.rp(this);
        break $l$block;
      }
      var discriminator = classDiscriminator(deserializer.qp(), this.r4m());
      var tmp2 = this.s4m();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = deserializer.qp().vq();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.x13();
        var tmp_0;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var jsonTree = tmp2;
      var tmp0_safe_receiver = jsonTree.qd(discriminator);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
      var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
      var tmp_1;
      try {
        tmp_1 = findPolymorphicSerializer(deserializer, this, type);
      } catch ($p) {
        if ($p instanceof SerializationException) {
          var it = $p;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var shortMessage = ensureNotNull(it.message);
          var tmp_2;
          if (this.r4m().l4k_1.p4m_1) {
            var tmp$ret$10 = jsonTree.toString();
            tmp_2 = toString(minify(tmp$ret$10));
          } else {
            tmp_2 = null;
          }
          var inputValue_0 = tmp_2;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
        } else {
          throw $p;
        }
      }
      var tmp_3 = tmp_1;
      var actualSerializer = isInterface(tmp_3, DeserializationStrategy) ? tmp_3 : THROW_CCE();
      tmp$ret$0 = readPolymorphicJson(this.r4m(), discriminator, jsonTree, actualSerializer);
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).w13 = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).ps = function (descriptor) {
    var currentObject = this.s4r();
    var tmp0_subject = descriptor.wq();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.r4m();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = descriptor.vq();
      if (!(currentObject instanceof JsonArray)) {
        var tmp2 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.x13();
        var tmp_2;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$6 = toString(currentObject);
          tmp_2 = toString(minify(tmp$ret$6));
        } else {
          tmp_2 = null;
        }
        var inputValue = tmp_2;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.r4m();
        var keyDescriptor = carrierDescriptor(descriptor.dr(0), this_0.et());
        var keyKind = keyDescriptor.wq();
        var tmp_3;
        var tmp_4;
        if (keyKind instanceof PrimitiveKind) {
          tmp_4 = true;
        } else {
          tmp_4 = equals(keyKind, SerialKind$ENUM$getInstance());
        }
        if (tmp_4) {
          var tmp_5 = this.r4m();
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName_0 = descriptor.vq();
          if (!(currentObject instanceof JsonObject)) {
            var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_0;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path_0 = this.x13();
            var tmp_6;
            if (this.r4m().l4k_1.p4m_1) {
              var tmp$ret$15 = toString(currentObject);
              tmp_6 = toString(minify(tmp$ret$15));
            } else {
              tmp_6 = null;
            }
            var inputValue_0 = tmp_6;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path_0, null, inputValue_0), tmp2_0, -1, path_0, inputValue_0, null);
          }
          tmp_3 = new JsonTreeMapDecoder(tmp_5, currentObject, descriptor);
        } else {
          if (this_0.l4k_1.b4m_1) {
            var tmp_7 = this.r4m();
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            var serialName_1 = descriptor.vq();
            if (!(currentObject instanceof JsonArray)) {
              var tmp2_1 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_1;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var path_1 = this.x13();
              var tmp_8;
              if (this.r4m().l4k_1.p4m_1) {
                var tmp$ret$23 = toString(currentObject);
                tmp_8 = toString(minify(tmp$ret$23));
              } else {
                tmp_8 = null;
              }
              var inputValue_1 = tmp_8;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path_1, null, inputValue_1), tmp2_1, -1, path_1, inputValue_1, null);
            }
            tmp_3 = new JsonTreeListDecoder(tmp_7, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_3;
      } else {
        var tmp_9 = this.r4m();
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName_2 = descriptor.vq();
        if (!(currentObject instanceof JsonObject)) {
          var tmp2_2 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_2;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var path_2 = this.x13();
          var tmp_10;
          if (this.r4m().l4k_1.p4m_1) {
            var tmp$ret$30 = toString(currentObject);
            tmp_10 = toString(minify(tmp$ret$30));
          } else {
            tmp_10 = null;
          }
          var inputValue_2 = tmp_10;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_2, path_2, null, inputValue_2), tmp2_2, -1, path_2, inputValue_2, null);
        }
        tmp = new JsonTreeDecoder(tmp_9, currentObject, descriptor, this.p4r_1);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).qs = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).as = function () {
    return !(this.s4r() instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).u4r = function (tag, enumDescriptor) {
    var tmp = this.r4m();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    var tmp2 = this.t4r(tag);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = enumDescriptor.vq();
    if (!(tmp2 instanceof JsonPrimitive)) {
      var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.r4r(tag);
      var tmp_0;
      if (this.r4m().l4k_1.p4m_1) {
        var tmp$ret$7 = toString(tmp2);
        tmp_0 = toString(minify(tmp$ret$7));
      } else {
        tmp_0 = null;
      }
      var inputValue = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
    }
    return getJsonNameIndexOrThrow(enumDescriptor, tmp, tmp2.g3f());
  };
  protoOf(AbstractJsonTreeDecoder).j14 = function (tag, enumDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.u4r(typeof tmp === 'string' ? tmp : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).v4r = function (tag) {
    return !(this.t4r(tag) === JsonNull$getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).z13 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.v4r(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).w4r = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'boolean';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_booleanOrNull(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).a14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.w4r(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).x4r = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'byte';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-128, 127);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToByte(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).b14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.x4r(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).y4r = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'short';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-32768, 32767);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToShort(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).c14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.y4r(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).z4r = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'int';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-2147483648, 2147483647);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToInt(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).d14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.z4r(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).a4s = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'long';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = parseLongImpl(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).e14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.a4s(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).b4s = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'float';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_float(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.r4m().l4k_1.i4m_1;
    if (specialFp || isFinite(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.r4m().l4k_1.p4m_1) {
      var tmp$ret$13 = toString(this.s4r());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).f14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.b4s(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).c4s = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'double';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_double(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.r4m().l4k_1.i4m_1;
    if (specialFp || isFinite_0(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.r4m().l4k_1.p4m_1) {
      var tmp$ret$13 = toString(this.s4r());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).g14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.c4s(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).d4s = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.t4r(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'char';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = new Char(single(literal.g3f()));
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0.x1_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).h14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.d4s(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).e4s = function (tag) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.t4r(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'string';
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.r4r(tag);
      var tmp;
      if (this.r4m().l4k_1.p4m_1) {
        var tmp$ret$6 = toString(value);
        tmp = toString(minify(tmp$ret$6));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
    }
    var value_0 = value;
    if (!(value_0 instanceof JsonLiteral)) {
      var tmp2_0 = "Expected string value for a non-null key '" + tag + "', got null literal instead";
      var tmp4 = this.r4r(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint = "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.";
      var tmp_0;
      if (this.r4m().l4k_1.p4m_1) {
        var tmp$ret$10 = toString(this.s4r());
        tmp_0 = toString(minify(tmp$ret$10));
      } else {
        tmp_0 = null;
      }
      var inputValue_0 = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, tmp4, hint, inputValue_0), tmp2_0, -1, tmp4, inputValue_0, hint);
    }
    if (!value_0.f4n_1 && !this.r4m().l4k_1.a4m_1) {
      var tmp2_1 = "String literal for value of key '" + tag + "' should be quoted";
      var tmp4_0 = this.r4r(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint_0 = "Use 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.";
      var tmp_1;
      if (this.r4m().l4k_1.p4m_1) {
        var tmp$ret$14 = toString(this.s4r());
        tmp_1 = toString(minify(tmp$ret$14));
      } else {
        tmp_1 = null;
      }
      var inputValue_1 = tmp_1;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, tmp4_0, hint_0, inputValue_1), tmp2_1, -1, tmp4_0, inputValue_1, hint_0);
    }
    return value_0.h4n_1;
  };
  protoOf(AbstractJsonTreeDecoder).i14 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.e4s(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).f4s = function (tag, inlineDescriptor) {
    var tmp;
    if (get_isUnsignedNumber(inlineDescriptor)) {
      var tmp_0 = this.r4m();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      var tmp2 = this.t4r(tag);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = inlineDescriptor.vq();
      if (!(tmp2 instanceof JsonPrimitive)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.r4r(tag);
        var tmp_1;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$7 = toString(tmp2);
          tmp_1 = toString(minify(tmp$ret$7));
        } else {
          tmp_1 = null;
        }
        var inputValue = tmp_1;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var lexer = StringJsonLexer_0(tmp_0, tmp2.g3f());
      tmp = new JsonDecoderForUnsignedTypes(lexer, this.r4m());
    } else {
      tmp = protoOf(NamedValueDecoder).k14.call(this, tag, inlineDescriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).k14 = function (tag, inlineDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.f4s(typeof tmp === 'string' ? tmp : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).ms = function (descriptor) {
    return !(this.v13() == null) ? protoOf(NamedValueDecoder).ms.call(this, descriptor) : (new JsonPrimitiveDecoder(this.r4m(), this.n1(), this.p4r_1)).ms(descriptor);
  };
  var JsonTreeDecoder$static_init_state;
  function JsonTreeDecoder$static_init() {
    var state = JsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeDecoder);
    }
    JsonTreeDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeDecoder$coerceInputValue($this, descriptor, index, element) {
    var tmp0 = $this.r4m();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.er(index);
      var elementDescriptor = descriptor.dr(index);
      var tmp;
      if (isOptional && !elementDescriptor.oq()) {
        tmp = element instanceof JsonNull;
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.wq(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.oq()) {
          tmp_0 = element instanceof JsonNull;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_safe_receiver = element instanceof JsonPrimitive ? element : null;
        var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.l4k_1.d4m_1 && elementDescriptor.oq();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function JsonTreeDecoder$throwUnknownKey($this, key) {
    var tmp2 = "Encountered an unknown key '" + key + "'";
    var tmp4 = $this.x13();
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.";
    var tmp;
    if ($this.r4m().l4k_1.p4m_1) {
      var tmp$ret$3 = $this.n1().toString();
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, tmp4, hint, inputValue), tmp2, -1, tmp4, inputValue, hint);
  }
  function JsonTreeDecoder(json, value, descriptor, polymorphicDiscriminator, polyDescriptor) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    JsonTreeDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.m4s_1 = value;
    this.n4s_1 = polyDescriptor;
    this.o4s_1 = this.n1().l1().t();
    this.p4s_1 = this.q4r_1.d4m_1 ? null : new JsonElementMarker(descriptor);
    this.q4s_1 = null;
    this.r4s_1 = null;
  }
  protoOf(JsonTreeDecoder).n1 = function () {
    return this.m4s_1;
  };
  protoOf(JsonTreeDecoder).gt = function (descriptor) {
    var entries = this.o4s_1;
    $l$loop: while (entries.u()) {
      var entry = entries.v();
      var key = entry.m1();
      var index = getJsonNameIndex(descriptor, this.r4m(), key);
      if (!(index === -3)) {
        if (this.q4r_1.f4m_1 && JsonTreeDecoder$coerceInputValue(this, descriptor, index, entry.n1())) {
          continue $l$loop;
        }
        var tmp0_safe_receiver = this.p4s_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.f4o(index);
        }
        this.q4s_1 = key;
        this.r4s_1 = entry.n1();
        return index;
      }
      if (!(key === this.p4r_1) && !ignoreUnknownKeys(descriptor, this.r4m())) {
        JsonTreeDecoder$throwUnknownKey(this, key);
      }
    }
    var tmp1_safe_receiver = this.p4s_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.g4o();
    var markerIndex = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
    if (!(markerIndex === -1)) {
      this.q4s_1 = descriptor.ar(markerIndex);
      this.r4s_1 = null;
    }
    return markerIndex;
  };
  protoOf(JsonTreeDecoder).as = function () {
    var tmp;
    var tmp0_safe_receiver = this.p4s_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.e4o_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = protoOf(AbstractJsonTreeDecoder).as.call(this);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JsonTreeDecoder).r13 = function (descriptor, index) {
    var tmp0_elvis_lhs = this.q4s_1;
    return tmp0_elvis_lhs == null ? descriptor.ar(index) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).t4r = function (tag) {
    var tmp0_elvis_lhs = this.r4s_1;
    return tmp0_elvis_lhs == null ? getValue(this.n1(), tag) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).ps = function (descriptor) {
    if (descriptor === this.n4s_1) {
      var tmp = this.r4m();
      var tmp2 = this.s4r();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = this.n4s_1.vq();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.x13();
        var tmp_0;
        if (this.r4m().l4k_1.p4m_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      return new JsonTreeDecoder(tmp, tmp2, descriptor, this.p4r_1, this.n4s_1);
    }
    return protoOf(AbstractJsonTreeDecoder).ps.call(this, descriptor);
  };
  var JsonTreeListDecoder$static_init_state;
  function JsonTreeListDecoder$static_init() {
    var state = JsonTreeListDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeListDecoder);
    }
    JsonTreeListDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeListDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeListDecoder(json, value) {
    JsonTreeListDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value);
    this.y4s_1 = value;
    this.z4s_1 = this.y4s_1.d1();
    this.a4t_1 = -1;
  }
  protoOf(JsonTreeListDecoder).n1 = function () {
    return this.y4s_1;
  };
  protoOf(JsonTreeListDecoder).r13 = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).t4r = function (tag) {
    return this.y4s_1.h1(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).gt = function (descriptor) {
    while (this.a4t_1 < (this.z4s_1 - 1 | 0)) {
      this.a4t_1 = this.a4t_1 + 1 | 0;
      return this.a4t_1;
    }
    return -1;
  };
  var JsonPrimitiveDecoder$static_init_state;
  function JsonPrimitiveDecoder$static_init() {
    var state = JsonPrimitiveDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonPrimitiveDecoder);
    }
    JsonPrimitiveDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonPrimitiveDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonPrimitiveDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    JsonPrimitiveDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.h4t_1 = value;
    this.l14('primitive');
  }
  protoOf(JsonPrimitiveDecoder).n1 = function () {
    return this.h4t_1;
  };
  protoOf(JsonPrimitiveDecoder).gt = function (descriptor) {
    return 0;
  };
  protoOf(JsonPrimitiveDecoder).t4r = function (tag) {
    // Inline function 'kotlin.require' call
    if (!(tag === 'primitive')) {
      var message = "This input can only handle primitives with 'primitive' tag";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.h4t_1;
  };
  var JsonTreeMapDecoder$static_init_state;
  function JsonTreeMapDecoder$static_init() {
    var state = JsonTreeMapDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeMapDecoder);
    }
    JsonTreeMapDecoder$static_init_state = 0;
    try {
      JsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeMapDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeMapDecoder(json, value, descriptor) {
    JsonTreeMapDecoder$static_init();
    JsonTreeDecoder.call(this, json, value, descriptor);
    this.u4t_1 = toList(value.t2());
    this.v4t_1 = imul(this.u4t_1.d1(), 2);
    this.w4t_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).r13 = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.u4t_1.h1(i);
  };
  protoOf(JsonTreeMapDecoder).gt = function (descriptor) {
    while (this.w4t_1 < (this.v4t_1 - 1 | 0)) {
      this.w4t_1 = this.w4t_1 + 1 | 0;
      return this.w4t_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).t4r = function (tag) {
    return (this.w4t_1 % 2 | 0) === 0 ? JsonPrimitive_0(tag) : getValue(this.n1(), tag);
  };
  protoOf(JsonTreeMapDecoder).qs = function (descriptor) {
  };
  function AbstractJsonLexer$appendEscape($this, lastPosition, current) {
    $this.x4t(lastPosition, current);
    return AbstractJsonLexer$appendEsc($this, current + 1 | 0);
  }
  function AbstractJsonLexer$decodedString($this, lastPosition, currentPosition) {
    $this.x4t(lastPosition, currentPosition);
    var result = $this.b4l_1.toString();
    $this.b4l_1.oc(0);
    return result;
  }
  function AbstractJsonLexer$takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.a4l_1);
    $this.a4l_1 = null;
    return this_0;
  }
  function AbstractJsonLexer$wasUnquotedString($this) {
    return !(charSequenceGet($this.y4t(), $this.y4k_1 - 1 | 0) === Char$__init__impl__fq95zl(34));
  }
  function AbstractJsonLexer$appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.z4t(currentPosition);
    if (currentPosition === -1) {
      $this.i4o('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.y4t();
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var currentChar = charSequenceGet(tmp, _unary__edvuaz);
    if (currentChar === Char$__init__impl__fq95zl(117)) {
      return AbstractJsonLexer$appendHex($this, $this.y4t(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === Char$__init__impl__fq95zl(0)) {
      $this.i4o("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.b4l_1.s(c);
    return currentPosition;
  }
  function AbstractJsonLexer$appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.y4k_1 = startPos;
      $this.a4u();
      if (($this.y4k_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.i4o('Unexpected EOF during unicode escape');
      }
      return AbstractJsonLexer$appendHex($this, source, $this.y4k_1);
    }
    $this.b4l_1.s(numberToChar((((AbstractJsonLexer$fromHexChar($this, source, startPos) << 12) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + AbstractJsonLexer$fromHexChar($this, source, startPos + 3 | 0) | 0));
    return startPos + 4 | 0;
  }
  function AbstractJsonLexer$fromHexChar($this, source, currentPosition) {
    var character = charSequenceGet(source, currentPosition);
    var tmp;
    if (Char$__init__impl__fq95zl(48) <= character ? character <= Char$__init__impl__fq95zl(57) : false) {
      // Inline function 'kotlin.code' call
      var tmp_0 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      tmp = tmp_0 - Char$toInt_impl_972ymf(this_0) | 0;
    } else if (Char$__init__impl__fq95zl(97) <= character ? character <= Char$__init__impl__fq95zl(102) : false) {
      // Inline function 'kotlin.code' call
      var tmp_1 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      tmp = (tmp_1 - Char$toInt_impl_972ymf(this_1) | 0) + 10 | 0;
    } else if (Char$__init__impl__fq95zl(65) <= character ? character <= Char$__init__impl__fq95zl(70) : false) {
      // Inline function 'kotlin.code' call
      var tmp_2 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(65);
      tmp = (tmp_2 - Char$toInt_impl_972ymf(this_2) | 0) + 10 | 0;
    } else {
      $this.i4o("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.z4t(start);
    if (current >= charSequenceLength($this.y4t()) || current === -1) {
      $this.i4o('EOF');
    }
    var tmp = $this.y4t();
    var _unary__edvuaz = current;
    current = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charSequenceGet(tmp, _unary__edvuaz);
    var tmp0_subject = Char$toInt_impl_972ymf(this_0) | 32;
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_1 = Char$__init__impl__fq95zl(116);
    if (tmp0_subject === Char$toInt_impl_972ymf(this_1)) {
      AbstractJsonLexer$consumeBooleanLiteral($this, 'rue', current);
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(102);
      if (tmp0_subject === Char$toInt_impl_972ymf(this_2)) {
        AbstractJsonLexer$consumeBooleanLiteral($this, 'alse', current);
        tmp_0 = false;
      } else {
        $this.i4o("Expected valid boolean literal prefix, but had '" + $this.j4p() + "'");
      }
    }
    return tmp_0;
  }
  function AbstractJsonLexer$consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.y4t()) - current | 0) < literalSuffix.length) {
      $this.i4o('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charCodeAt(literalSuffix, i);
        var actual = charSequenceGet($this.y4t(), current + i | 0);
        // Inline function 'kotlin.code' call
        // Inline function 'kotlin.code' call
        if (!(Char$toInt_impl_972ymf(expected) === (Char$toInt_impl_972ymf(actual) | 32))) {
          $this.i4o("Expected valid boolean literal prefix, but had '" + $this.j4p() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.y4k_1 = current + literalSuffix.length | 0;
  }
  function AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -toNumber(exponentAccumulator);
        var tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = toNumber(exponentAccumulator);
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer(configuration) {
    this.x4k_1 = configuration;
    this.y4k_1 = 0;
    this.z4k_1 = new JsonPath(this.x4k_1);
    this.a4l_1 = null;
    this.b4l_1 = StringBuilder$StringBuilder_init_$Create$_0();
  }
  protoOf(AbstractJsonLexer).a4u = function () {
  };
  protoOf(AbstractJsonLexer).y4q = function () {
    var current = this.b4u();
    var source = this.y4t();
    if (current >= charSequenceLength(source) || current === -1)
      return false;
    if (charSequenceGet(source, current) === Char$__init__impl__fq95zl(44)) {
      this.y4k_1 = this.y4k_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(AbstractJsonLexer).c4u = function (c) {
    return c === Char$__init__impl__fq95zl(125) || c === Char$__init__impl__fq95zl(93) || (c === Char$__init__impl__fq95zl(58) || c === Char$__init__impl__fq95zl(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).c4l = function () {
    var nextToken = this.l4p();
    if (!(nextToken === 10)) {
      this.i4o('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.y4t(), this.y4k_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).f4p = function (expected) {
    var token = this.l4p();
    if (!(token === expected)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected_0 = tokenDescription(expected);
      var position = true && this.y4k_1 > 0 ? this.y4k_1 - 1 | 0 : this.y4k_1;
      var s = this.y4k_1 === charSequenceLength(this.y4t()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.y4t(), position));
      var tmp$ret$1 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
      this.i4o(tmp$ret$1, position);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).d4u = function (expected) {
    if (this.y4k_1 > 0 && expected === Char$__init__impl__fq95zl(34)) {
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.y4k_1;
        try {
          this.y4k_1 = this.y4k_1 - 1 | 0;
          tmp$ret$0 = this.j4p();
          break $l$block;
        }finally {
          this.y4k_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$0;
      if (inputLiteral === 'null') {
        this.h4o("Expected string literal but 'null' literal was found", this.y4k_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expectedToken = charToTokenClass(expected);
    var expected_0 = tokenDescription(expectedToken);
    var position = true && this.y4k_1 > 0 ? this.y4k_1 - 1 | 0 : this.y4k_1;
    var s = this.y4k_1 === charSequenceLength(this.y4t()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.y4t(), position));
    var tmp$ret$3 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
    this.i4o(tmp$ret$3, position);
  };
  protoOf(AbstractJsonLexer).g4p = function () {
    var source = this.y4t();
    var cpos = this.y4k_1;
    $l$loop_0: while (true) {
      cpos = this.z4t(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === Char$__init__impl__fq95zl(32) || ch === Char$__init__impl__fq95zl(10) || ch === Char$__init__impl__fq95zl(13) || ch === Char$__init__impl__fq95zl(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.y4k_1 = cpos;
      return charToTokenClass(ch);
    }
    this.y4k_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).z4q = function (doConsume) {
    var current = this.b4u();
    current = this.z4t(current);
    var len = charSequenceLength(this.y4t()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charCodeAt('null', i) === charSequenceGet(this.y4t(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.y4t(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.y4k_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).g4r = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.z4q(doConsume) : $super.z4q.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).a4r = function (isLenient) {
    var token = this.g4p();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.j4p();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.i4p();
    }
    var string = tmp;
    this.a4l_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).e4u = function () {
    this.a4l_1 = null;
  };
  protoOf(AbstractJsonLexer).t16 = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.y4t();
    return toString(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).i4p = function () {
    if (!(this.a4l_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    return this.d4r();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === Char$__init__impl__fq95zl(34))) {
      if (char === Char$__init__impl__fq95zl(92)) {
        usedAppend = true;
        currentPosition = this.z4t(AbstractJsonLexer$appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.i4o('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.x4t(lastPosition, currentPosition);
          currentPosition = this.z4t(currentPosition);
          if (currentPosition === -1) {
            this.i4o('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.t16(lastPosition, currentPosition);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.y4k_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).e4r = function () {
    var result = this.j4p();
    if (result === 'null' && AbstractJsonLexer$wasUnquotedString(this)) {
      this.i4o("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).j4p = function () {
    if (!(this.a4l_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    var current = this.b4u();
    if (current >= charSequenceLength(this.y4t()) || current === -1) {
      this.i4o('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.y4t(), current));
    if (token === 1) {
      return this.i4p();
    }
    if (!(token === 0)) {
      this.i4o('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.y4t(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.y4t(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.y4t())) {
        usedAppend = true;
        this.x4t(this.y4k_1, current);
        var eof = this.z4t(current);
        if (eof === -1) {
          this.y4k_1 = current;
          return AbstractJsonLexer$decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.t16(this.y4k_1, current);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, this.y4k_1, current);
    }
    var result = tmp;
    this.y4k_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).x4t = function (fromIndex, toIndex) {
    this.b4l_1.ic(this.y4t(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).c4r = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList$ArrayList_init_$Create$();
    var lastToken = this.g4p();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.j4p();
      return Unit$instance;
    }
    $l$loop: while (true) {
      lastToken = this.g4p();
      if (lastToken === 1) {
        if (allowLenientStrings)
          this.j4p();
        else
          this.d4r();
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 || tmp0_subject === 6) {
        tokenStack.c1(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last(tokenStack) === 8)) {
          this.i4o('found ] instead of }');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last(tokenStack) === 6)) {
          this.i4o('found } instead of ]');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.i4o('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.l4p();
      if (tokenStack.d1() === 0)
        return Unit$instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString(this.y4t()) + "', currentPosition=" + this.y4k_1 + ')';
  };
  protoOf(AbstractJsonLexer).b4r = function (key) {
    var processed = this.t16(0, this.y4k_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    this.h4o("Encountered an unknown key '" + key + "'", lastIndexOf_0, "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.");
  };
  protoOf(AbstractJsonLexer).h4o = function (message, position, hint) {
    throw decodingExceptionOf_0(this, message, position, this.z4k_1.x4o(), hint, this.y4t());
  };
  protoOf(AbstractJsonLexer).i4o = function (message, position, hint, $super) {
    position = position === VOID ? this.y4k_1 : position;
    hint = hint === VOID ? null : hint;
    return $super === VOID ? this.h4o(message, position, hint) : $super.h4o.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).i4r = function () {
    var current = this.b4u();
    current = this.z4t(current);
    if (current >= charSequenceLength(this.y4t()) || current === -1) {
      this.i4o('EOF');
    }
    var tmp;
    if (charSequenceGet(this.y4t(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.y4t())) {
        this.i4o('EOF');
      }
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var accumulator = new Long(0, 0);
    var exponentAccumulator = new Long(0, 0);
    var isNegative = false;
    var isExponentPositive = false;
    var hasExponent = false;
    var start = current;
    $l$loop_4: while (!(current === charSequenceLength(this.y4t()))) {
      var ch = charSequenceGet(this.y4t(), current);
      if ((ch === Char$__init__impl__fq95zl(101) || ch === Char$__init__impl__fq95zl(69)) && !hasExponent) {
        if (current === start) {
          this.i4o("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current);
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45) && hasExponent) {
        if (current === start) {
          this.i4o("Unexpected symbol '-' in numeric literal", current);
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(43) && hasExponent) {
        if (current === start) {
          this.i4o("Unexpected symbol '+' in numeric literal", current);
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45)) {
        if (!(current === start)) {
          this.i4o("Unexpected symbol '-' in numeric literal", current);
        }
        isNegative = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      var token = charToTokenClass(ch);
      if (!(token === 0))
        break $l$loop_4;
      current = current + 1 | 0;
      var digit = Char$minus_impl_uffpsb(ch, Char$__init__impl__fq95zl(48));
      if (!(0 <= digit ? digit <= 9 : false)) {
        this.i4o("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current - 1 | 0);
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = exponentAccumulator;
        // Inline function 'kotlin.Long.plus' call
        var this_1 = multiply(this_0, fromInt(10));
        exponentAccumulator = add(this_1, fromInt(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.times' call
      var this_2 = accumulator;
      // Inline function 'kotlin.Long.minus' call
      var this_3 = multiply(this_2, fromInt(10));
      accumulator = subtract(this_3, fromInt(digit));
      if (compare(accumulator, new Long(0, 0)) > 0) {
        this.i4o('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.i4o('Expected numeric literal', current);
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.i4o('EOF');
      }
      if (!(charSequenceGet(this.y4t(), current) === Char$__init__impl__fq95zl(34))) {
        this.i4o('Expected closing quotation mark', current);
      }
      current = current + 1 | 0;
    }
    this.y4k_1 = current;
    if (hasExponent) {
      var doubleAccumulator = toNumber(accumulator) * AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > toNumber(new Long(-1, 2147483647)) || doubleAccumulator < toNumber(new Long(0, -2147483648))) {
        this.i4o('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.i4o("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!equalsLong(accumulator, new Long(0, -2147483648))) {
      tmp_0 = negate(accumulator);
    } else {
      this.i4o('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).c4n = function () {
    var result = this.i4r();
    var next = this.l4p();
    if (!(next === 10)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(10);
      var position = true && this.y4k_1 > 0 ? this.y4k_1 - 1 | 0 : this.y4k_1;
      var s = this.y4k_1 === charSequenceLength(this.y4t()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.y4t(), position));
      var tmp$ret$1 = "Expected input to contain a single valid number, but got '" + s + "' after it";
      this.i4o(tmp$ret$1, position);
    }
    return result;
  };
  protoOf(AbstractJsonLexer).h4r = function () {
    var current = this.b4u();
    if (current === charSequenceLength(this.y4t())) {
      this.i4o('EOF');
    }
    var tmp;
    if (charSequenceGet(this.y4t(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.y4k_1 === charSequenceLength(this.y4t())) {
        this.i4o('EOF');
      }
      if (!(charSequenceGet(this.y4t(), this.y4k_1) === Char$__init__impl__fq95zl(34))) {
        this.i4o('Expected closing quotation mark');
      }
      this.y4k_1 = this.y4k_1 + 1 | 0;
    }
    return result;
  };
  function tokenDescription(token) {
    return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
  }
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char$toInt_impl_972ymf(c) < 126) {
      // Inline function 'kotlin.code' call
      tmp = CharMappings$getInstance().g4u_1[Char$toInt_impl_972ymf(c)];
    } else {
      tmp = 0;
    }
    return tmp;
  }
  function escapeToChar(c) {
    return c < 117 ? CharMappings$getInstance().f4u_1[c] : Char$__init__impl__fq95zl(0);
  }
  var CharMappings$instance;
  function CharMappings$getInstance() {
    if (CharMappings$instance == null)
      new CharMappings();
    return CharMappings$instance;
  }
  function CharMappings$initEscape($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2ESC($this, i, Char$__init__impl__fq95zl(117));
      }
       while (inductionVariable <= 31);
    CharMappings$initC2ESC($this, 8, Char$__init__impl__fq95zl(98));
    CharMappings$initC2ESC($this, 9, Char$__init__impl__fq95zl(116));
    CharMappings$initC2ESC($this, 10, Char$__init__impl__fq95zl(110));
    CharMappings$initC2ESC($this, 12, Char$__init__impl__fq95zl(102));
    CharMappings$initC2ESC($this, 13, Char$__init__impl__fq95zl(114));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(47), Char$__init__impl__fq95zl(47));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(34), Char$__init__impl__fq95zl(34));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(92), Char$__init__impl__fq95zl(92));
  }
  function CharMappings$initCharToToken($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2TC($this, i, 127);
      }
       while (inductionVariable <= 32);
    CharMappings$initC2TC($this, 9, 3);
    CharMappings$initC2TC($this, 10, 3);
    CharMappings$initC2TC($this, 13, 3);
    CharMappings$initC2TC($this, 32, 3);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(44), 4);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(58), 5);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(123), 6);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(125), 7);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(91), 8);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(93), 9);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(34), 1);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(92), 2);
  }
  function CharMappings$initC2ESC($this, c, esc) {
    if (!(esc === Char$__init__impl__fq95zl(117))) {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char$toInt_impl_972ymf(esc);
      $this.f4u_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function CharMappings$initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2ESC($this, tmp$ret$0, esc);
  }
  function CharMappings$initC2TC($this, c, cl) {
    $this.g4u_1[c] = cl;
  }
  function CharMappings$initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings$instance = this;
    this.f4u_1 = charArray(117);
    this.g4u_1 = new Int8Array(126);
    CharMappings$initEscape(this);
    CharMappings$initCharToToken(this);
  }
  function StringJsonLexerWithComments(source, configuration) {
    StringJsonLexer.call(this, source, configuration);
  }
  protoOf(StringJsonLexerWithComments).l4p = function () {
    var source = this.y4t();
    var cpos = this.b4u();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.y4k_1 = cpos + 1 | 0;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).h4p = function () {
    var current = this.b4u();
    if (current >= this.y4t().length || current === -1)
      return false;
    return this.c4u(charCodeAt(this.y4t(), current));
  };
  protoOf(StringJsonLexerWithComments).x4q = function (expected) {
    var source = this.y4t();
    var current = this.b4u();
    if (current >= source.length || current === -1) {
      this.y4k_1 = -1;
      this.d4u(expected);
    }
    var c = charCodeAt(source, current);
    this.y4k_1 = current + 1 | 0;
    if (c === expected)
      return Unit$instance;
    else {
      this.d4u(expected);
    }
  };
  protoOf(StringJsonLexerWithComments).g4p = function () {
    var source = this.y4t();
    var cpos = this.b4u();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.y4k_1 = cpos;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).b4u = function () {
    var current = this.y4k_1;
    if (current === -1)
      return current;
    var source = this.y4t();
    $l$loop_1: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop_1;
      }
      if (c === Char$__init__impl__fq95zl(47) && (current + 1 | 0) < source.length) {
        var tmp0_subject = charCodeAt(source, current + 1 | 0);
        if (tmp0_subject === Char$__init__impl__fq95zl(47)) {
          current = indexOf_0(source, Char$__init__impl__fq95zl(10), current + 2 | 0);
          if (current === -1) {
            current = source.length;
          } else {
            current = current + 1 | 0;
          }
          continue $l$loop_1;
        } else if (tmp0_subject === Char$__init__impl__fq95zl(42)) {
          current = indexOf(source, '*/', current + 2 | 0);
          if (current === -1) {
            this.y4k_1 = source.length;
            this.i4o('Expected end of the block comment: "*/", but had EOF instead');
          } else {
            current = current + 2 | 0;
          }
          continue $l$loop_1;
        }
      }
      break $l$loop_1;
    }
    this.y4k_1 = current;
    return current;
  };
  function StringJsonLexer(source, configuration) {
    AbstractJsonLexer.call(this, configuration);
    this.s4u_1 = source;
  }
  protoOf(StringJsonLexer).y4t = function () {
    return this.s4u_1;
  };
  protoOf(StringJsonLexer).z4t = function (position) {
    return position < this.y4t().length ? position : -1;
  };
  protoOf(StringJsonLexer).l4p = function () {
    var source = this.y4t();
    var cpos = this.y4k_1;
    $l$loop: while (!(cpos === -1) && cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.y4k_1 = cpos;
      return charToTokenClass(c);
    }
    this.y4k_1 = source.length;
    return 10;
  };
  protoOf(StringJsonLexer).h4p = function () {
    var current = this.y4k_1;
    if (current === -1)
      return false;
    var source = this.y4t();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.y4k_1 = current;
      return this.c4u(c);
    }
    this.y4k_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).b4u = function () {
    var current = this.y4k_1;
    if (current === -1)
      return current;
    var source = this.y4t();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.y4k_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).x4q = function (expected) {
    if (this.y4k_1 === -1) {
      this.d4u(expected);
    }
    var source = this.y4t();
    var cpos = this.y4k_1;
    $l$loop: while (cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.y4k_1 = cpos;
      if (c === expected)
        return Unit$instance;
      this.d4u(expected);
    }
    this.y4k_1 = -1;
    this.d4u(expected);
  };
  protoOf(StringJsonLexer).d4r = function () {
    this.x4q(Char$__init__impl__fq95zl(34));
    var current = this.y4k_1;
    var closingQuote = indexOf_0(this.y4t(), Char$__init__impl__fq95zl(34), current);
    if (closingQuote === -1) {
      this.j4p();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(1);
      var position = false && this.y4k_1 > 0 ? this.y4k_1 - 1 | 0 : this.y4k_1;
      var s = this.y4k_1 === charSequenceLength(this.y4t()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.y4t(), position));
      var tmp$ret$1 = 'Expected ' + expected + ", but had '" + s + "' instead";
      this.i4o(tmp$ret$1, position);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charCodeAt(this.y4t(), i) === Char$__init__impl__fq95zl(92)) {
          return this.consumeString2(this.y4t(), this.y4k_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.y4k_1 = closingQuote + 1 | 0;
    return substring(this.y4t(), current, closingQuote);
  };
  protoOf(StringJsonLexer).f4r = function (keyToMatch, isLenient) {
    var positionSnapshot = this.y4k_1;
    try {
      if (!(this.l4p() === 6))
        return null;
      var firstKey = this.a4r(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.e4u();
      if (!(this.l4p() === 5))
        return null;
      return this.a4r(isLenient);
    }finally {
      this.y4k_1 = positionSnapshot;
      this.e4u();
    }
  };
  function StringJsonLexer_0(json, source) {
    return !json.l4k_1.n4m_1 ? new StringJsonLexer(source, json.l4k_1) : new StringJsonLexerWithComments(source, json.l4k_1);
  }
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.n4k_1;
  }
  function createMapForCache(initialCapacity) {
    return HashMap$HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(defer$1).oq = get_isNullable;
  protoOf(defer$1).xq = get_isInline;
  protoOf(defer$1).zq = get_annotations;
  defineProp(protoOf(JsonException), 'message', function () {
    return this.e();
  });
  protoOf(JsonSerializersModuleValidator).v15 = contextual;
  //endregion
  //region block: init
  Json$static_init_state = 1;
  JsonImpl$static_init_state = 1;
  ClassDiscriminatorMode$static_init_state = 1;
  JsonElement$Companion$instance = new JsonElement$Companion();
  JsonPrimitive$Companion$instance = new JsonPrimitive$Companion();
  JsonArray$Companion$instance = new JsonArray$Companion();
  JsonObject$Companion$instance = new JsonObject$Companion();
  properties_initialized_JsonElement_kt_abxy8s = 1;
  properties_initialized_JsonNamesMap_kt_ljpf42 = 1;
  JsonPath$Tombstone$instance = new JsonPath$Tombstone();
  JsonPath$RedactedKey$instance = new JsonPath$RedactedKey();
  LexerMode$static_init_state = 1;
  StreamingJsonDecoder$static_init_state = 1;
  JsonDecoderForUnsignedTypes$static_init_state = 1;
  properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 1;
  properties_initialized_StringOps_kt_wzaea7 = 1;
  AbstractJsonTreeDecoder$static_init_state = 1;
  JsonTreeDecoder$static_init_state = 1;
  JsonTreeListDecoder$static_init_state = 1;
  JsonPrimitiveDecoder$static_init_state = 1;
  JsonTreeMapDecoder$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = JsonArray;
  _.$_$.b = JsonDecoder;
  _.$_$.c = JsonObject;
  _.$_$.d = JsonPrimitive;
  _.$_$.e = Json_0;
  _.$_$.f = get_boolean;
  _.$_$.g = get_booleanOrNull;
  _.$_$.h = get_double;
  _.$_$.i = get_doubleOrNull;
  _.$_$.j = get_float;
  _.$_$.k = get_floatOrNull;
  _.$_$.l = get_int;
  _.$_$.m = get_intOrNull;
  _.$_$.n = get_long;
  _.$_$.o = get_longOrNull;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
