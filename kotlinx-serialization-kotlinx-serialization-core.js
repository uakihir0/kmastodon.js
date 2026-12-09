(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-core'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-core'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.sb;
  var initMetadataForInterface = kotlin_kotlin.$_$.xa;
  var VOID = kotlin_kotlin.$_$.c;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.h2;
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var constructCallableReference = kotlin_kotlin.$_$.la;
  var emptyList = kotlin_kotlin.$_$.k6;
  var LazyThreadSafetyMode$PUBLICATION$getInstance = kotlin_kotlin.$_$.x1;
  var lazy = kotlin_kotlin.$_$.ng;
  var KProperty1 = kotlin_kotlin.$_$.rc;
  var getPropertyCallableRef = kotlin_kotlin.$_$.qa;
  var toString = kotlin_kotlin.$_$.wb;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var objectCreate = kotlin_kotlin.$_$.rb;
  var captureStack = kotlin_kotlin.$_$.da;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.c4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.e4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.g4;
  var IllegalArgumentException = kotlin_kotlin.$_$.jf;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.s5;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.y2;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.r;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.q;
  var THROW_CCE = kotlin_kotlin.$_$.qf;
  var isInterface = kotlin_kotlin.$_$.ib;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var KClass = kotlin_kotlin.$_$.oc;
  var Triple = kotlin_kotlin.$_$.sf;
  var getKClass = kotlin_kotlin.$_$.mc;
  var Pair = kotlin_kotlin.$_$.nf;
  var Map$Entry = kotlin_kotlin.$_$.f5;
  var KtMap = kotlin_kotlin.$_$.g5;
  var KtMutableMap = kotlin_kotlin.$_$.j5;
  var LinkedHashMap = kotlin_kotlin.$_$.c5;
  var HashMap = kotlin_kotlin.$_$.a5;
  var KtSet = kotlin_kotlin.$_$.l5;
  var KtMutableSet = kotlin_kotlin.$_$.k5;
  var LinkedHashSet = kotlin_kotlin.$_$.d5;
  var HashSet = kotlin_kotlin.$_$.b5;
  var Collection = kotlin_kotlin.$_$.z4;
  var KtList = kotlin_kotlin.$_$.e5;
  var KtMutableList = kotlin_kotlin.$_$.h5;
  var ArrayList = kotlin_kotlin.$_$.y4;
  var copyToArray = kotlin_kotlin.$_$.h6;
  var Result = kotlin_kotlin.$_$.of;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var equals = kotlin_kotlin.$_$.na;
  var getStringHashCode = kotlin_kotlin.$_$.ra;
  var isBlank = kotlin_kotlin.$_$.id;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var toList = kotlin_kotlin.$_$.x7;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.z2;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.f3;
  var toHashSet = kotlin_kotlin.$_$.u7;
  var toBooleanArray = kotlin_kotlin.$_$.s7;
  var withIndex = kotlin_kotlin.$_$.d8;
  var to = kotlin_kotlin.$_$.tg;
  var toMap = kotlin_kotlin.$_$.z7;
  var lazy_0 = kotlin_kotlin.$_$.og;
  var contentEquals = kotlin_kotlin.$_$.t5;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var getKClassFromExpression = kotlin_kotlin.$_$.lc;
  var Long = kotlin_kotlin.$_$.lf;
  var Char = kotlin_kotlin.$_$.bf;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.k2;
  var Duration = kotlin_kotlin.$_$.ve;
  var Instant$Companion$getInstance = kotlin_kotlin.$_$.l2;
  var Uuid$Companion$getInstance = kotlin_kotlin.$_$.m2;
  var toIntOrNull = kotlin_kotlin.$_$.je;
  var hashCode = kotlin_kotlin.$_$.sa;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.j4;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.m4;
  var isArray = kotlin_kotlin.$_$.ab;
  var coerceAtLeast = kotlin_kotlin.$_$.bc;
  var addAll = kotlin_kotlin.$_$.m5;
  var ArrayList$ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.a3;
  var HashSet$HashSet_init_$Create$_0 = kotlin_kotlin.$_$.g3;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.l3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_0 = kotlin_kotlin.$_$.m3;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.c3;
  var HashMap$HashMap_init_$Create$_0 = kotlin_kotlin.$_$.d3;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.i3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.j3;
  var HashSet$HashSet_init_$Create$_1 = kotlin_kotlin.$_$.e3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_1 = kotlin_kotlin.$_$.k3;
  var until = kotlin_kotlin.$_$.gc;
  var step = kotlin_kotlin.$_$.fc;
  var getValue = kotlin_kotlin.$_$.t6;
  var HashMap$HashMap_init_$Create$_1 = kotlin_kotlin.$_$.b3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_1 = kotlin_kotlin.$_$.h3;
  var longArray = kotlin_kotlin.$_$.nb;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var get_lastIndex = kotlin_kotlin.$_$.y6;
  var shiftLeft = kotlin_kotlin.$_$.v9;
  var bitwiseOr = kotlin_kotlin.$_$.h9;
  var equalsLong = kotlin_kotlin.$_$.n9;
  var invert = kotlin_kotlin.$_$.p9;
  var countTrailingZeroBits = kotlin_kotlin.$_$.gg;
  var joinToString = kotlin_kotlin.$_$.w6;
  var toString_0 = kotlin_kotlin.$_$.sg;
  var KTypeParameter = kotlin_kotlin.$_$.sc;
  var booleanArray = kotlin_kotlin.$_$.ca;
  var emptyMap = kotlin_kotlin.$_$.l6;
  var contentHashCode = kotlin_kotlin.$_$.w5;
  var Char$Companion$getInstance = kotlin_kotlin.$_$.n2;
  var isCharArray = kotlin_kotlin.$_$.db;
  var copyOf = kotlin_kotlin.$_$.b6;
  var DoubleCompanionObject$instance = kotlin_kotlin.$_$.d2;
  var isDoubleArray = kotlin_kotlin.$_$.fb;
  var copyOf_0 = kotlin_kotlin.$_$.d6;
  var FloatCompanionObject$instance = kotlin_kotlin.$_$.e2;
  var isFloatArray = kotlin_kotlin.$_$.gb;
  var copyOf_1 = kotlin_kotlin.$_$.e6;
  var Long$Companion$getInstance = kotlin_kotlin.$_$.o2;
  var isLongArray = kotlin_kotlin.$_$.q9;
  var copyOf_2 = kotlin_kotlin.$_$.z5;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.s2;
  var ULongArray$__get_size__impl__iuihob = kotlin_kotlin.$_$.l1;
  var ULongArray = kotlin_kotlin.$_$.xf;
  var ULongArray$__get_storage__impl__wn23jt = kotlin_kotlin.$_$.m1;
  var ULongArray$__init__impl__fz0jjx = kotlin_kotlin.$_$.j1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.g1;
  var IntCompanionObject$instance = kotlin_kotlin.$_$.f2;
  var isIntArray = kotlin_kotlin.$_$.hb;
  var copyOf_3 = kotlin_kotlin.$_$.g6;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.r2;
  var UIntArray$__get_size__impl__b1m232 = kotlin_kotlin.$_$.e1;
  var UIntArray = kotlin_kotlin.$_$.vf;
  var UIntArray$__get_storage__impl__setvsg = kotlin_kotlin.$_$.f1;
  var UIntArray$__init__impl__z8af7q = kotlin_kotlin.$_$.c1;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.z;
  var ShortCompanionObject$instance = kotlin_kotlin.$_$.g2;
  var isShortArray = kotlin_kotlin.$_$.kb;
  var copyOf_4 = kotlin_kotlin.$_$.y5;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var UShortArray$__get_size__impl__gijssl = kotlin_kotlin.$_$.s1;
  var UShortArray = kotlin_kotlin.$_$.zf;
  var UShortArray$__get_storage__impl__odbr99 = kotlin_kotlin.$_$.t1;
  var UShortArray$__init__impl__g8f5o3 = kotlin_kotlin.$_$.q1;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.n1;
  var ByteCompanionObject$instance = kotlin_kotlin.$_$.c2;
  var isByteArray = kotlin_kotlin.$_$.cb;
  var copyOf_5 = kotlin_kotlin.$_$.c6;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.q2;
  var UByteArray$__get_size__impl__g71o8f = kotlin_kotlin.$_$.x;
  var UByteArray = kotlin_kotlin.$_$.tf;
  var UByteArray$__get_storage__impl__n13fgz = kotlin_kotlin.$_$.y;
  var UByteArray$__init__impl__r6hmvd = kotlin_kotlin.$_$.u;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.s;
  var BooleanCompanionObject$instance = kotlin_kotlin.$_$.b2;
  var isBooleanArray = kotlin_kotlin.$_$.bb;
  var copyOf_6 = kotlin_kotlin.$_$.a6;
  var charArray = kotlin_kotlin.$_$.fa;
  var ULongArray$__init__impl__fz0jjx_0 = kotlin_kotlin.$_$.i1;
  var ULongArray$set_impl_iwotcp = kotlin_kotlin.$_$.k1;
  var UIntArray$__init__impl__z8af7q_0 = kotlin_kotlin.$_$.b1;
  var UIntArray$set_impl_3sgnlc = kotlin_kotlin.$_$.d1;
  var UShortArray$__init__impl__g8f5o3_0 = kotlin_kotlin.$_$.p1;
  var UShortArray$set_impl_qqk3fn = kotlin_kotlin.$_$.r1;
  var UByteArray$__init__impl__r6hmvd_0 = kotlin_kotlin.$_$.v;
  var UByteArray$set_impl_eufua5 = kotlin_kotlin.$_$.w;
  var trimIndent = kotlin_kotlin.$_$.se;
  var charSequenceLength = kotlin_kotlin.$_$.ia;
  var lastOrNull = kotlin_kotlin.$_$.a7;
  var get_lastIndex_0 = kotlin_kotlin.$_$.z6;
  var ULong = kotlin_kotlin.$_$.yf;
  var UInt = kotlin_kotlin.$_$.wf;
  var UByte = kotlin_kotlin.$_$.uf;
  var UShort = kotlin_kotlin.$_$.ag;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.pg;
  var asSequence = kotlin_kotlin.$_$.q5;
  var get_js = kotlin_kotlin.$_$.mb;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.j2;
  var findAssociatedObject = kotlin_kotlin.$_$.b;
  var get_indices = kotlin_kotlin.$_$.v6;
  var get_indices_0 = kotlin_kotlin.$_$.u6;
  var Unit = kotlin_kotlin.$_$.bg;
  var Instant = kotlin_kotlin.$_$.we;
  var Uuid = kotlin_kotlin.$_$.ye;
  var mapOf = kotlin_kotlin.$_$.f7;
  var Result$Companion$instance = kotlin_kotlin.$_$.p2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.o;
  var createFailure = kotlin_kotlin.$_$.hg;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [DeserializationStrategy]);
  initMetadataForClass(AbstractPolymorphicSerializer, 'AbstractPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PolymorphicSerializer, 'PolymorphicSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SerializationException, 'SerializationException', SerializationException$SerializationException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(UnknownFieldException, 'UnknownFieldException', VOID, SerializationException);
  initMetadataForClass(MissingFieldException, 'MissingFieldException', VOID, SerializationException);
  function get_isNullable() {
    return false;
  }
  function get_isInline() {
    return false;
  }
  function get_annotations() {
    return emptyList();
  }
  initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
  initMetadataForClass(ContextDescriptor, 'ContextDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(elementNames$$inlined$Iterable$1);
  initMetadataForClass(elementDescriptors$1);
  initMetadataForClass(elementDescriptors$$inlined$Iterable$1);
  initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
  initMetadataForInterface(CachedNames, 'CachedNames');
  initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(SerialKind, 'SerialKind');
  initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
  initMetadataForObject(PrimitiveKind$BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$BYTE, 'BYTE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$CHAR, 'CHAR', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$SHORT, 'SHORT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$LONG, 'LONG', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$FLOAT, 'FLOAT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  initMetadataForObject(PolymorphicKind$SEALED, 'SEALED', VOID, PolymorphicKind);
  initMetadataForObject(PolymorphicKind$OPEN, 'OPEN', VOID, PolymorphicKind);
  initMetadataForObject(SerialKind$ENUM, 'ENUM', VOID, SerialKind);
  initMetadataForObject(SerialKind$CONTEXTUAL, 'CONTEXTUAL', VOID, SerialKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(StructureKind$CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(StructureKind$LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(StructureKind$MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(StructureKind$OBJECT, 'OBJECT', VOID, StructureKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.rp(this);
  }
  initMetadataForInterface(Decoder, 'Decoder');
  function decodeSequentially() {
    return false;
  }
  function decodeCollectionSize(descriptor) {
    return -1;
  }
  function decodeSerializableElement$default(descriptor, index, deserializer, previousValue, $super) {
    previousValue = previousValue === VOID ? null : previousValue;
    return $super === VOID ? this.bt(descriptor, index, deserializer, previousValue) : $super.bt.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForObject(NothingSerializer_0, 'NothingSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DurationSerializer, 'DurationSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(InstantSerializer, 'InstantSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UuidSerializer, 'UuidSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(HashSetClassDesc, 'HashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(LinkedHashSetClassDesc, 'LinkedHashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(HashMapClassDesc, 'HashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(PrimitiveArrayDescriptor, 'PrimitiveArrayDescriptor', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(HashSetSerializer, 'HashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(LinkedHashSetSerializer, 'LinkedHashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(HashMapSerializer, 'HashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(PrimitiveArraySerializer, 'PrimitiveArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArrayBuilder, 'PrimitiveArrayBuilder');
  initMetadataForCompanion(ElementMarker$Companion);
  initMetadataForClass(ElementMarker, 'ElementMarker');
  initMetadataForClass(EnumSerializer, 'EnumSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
  initMetadataForClass(InlineClassDescriptor, 'InlineClassDescriptor', VOID, PluginGeneratedSerialDescriptor);
  function typeParametersSerializers() {
    return get_EMPTY_SERIALIZER_ARRAY();
  }
  initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlinePrimitiveDescriptor$1, VOID, VOID, VOID, [GeneratedSerializer]);
  initMetadataForObject(NothingSerialDescriptor, 'NothingSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(ObjectSerializer, 'ObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(SerializerFactory, 'SerializerFactory');
  initMetadataForObject(CharArraySerializer_0, 'CharArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(DoubleArraySerializer_0, 'DoubleArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(FloatArraySerializer_0, 'FloatArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(LongArraySerializer_0, 'LongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ULongArraySerializer_0, 'ULongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(IntArraySerializer_0, 'IntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UIntArraySerializer_0, 'UIntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ShortArraySerializer_0, 'ShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UShortArraySerializer_0, 'UShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ByteArraySerializer_0, 'ByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UByteArraySerializer_0, 'UByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(BooleanArraySerializer_0, 'BooleanArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(DoubleArrayBuilder, 'DoubleArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(FloatArrayBuilder, 'FloatArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(LongArrayBuilder, 'LongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ULongArrayBuilder, 'ULongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(IntArrayBuilder, 'IntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UIntArrayBuilder, 'UIntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ShortArrayBuilder, 'ShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UShortArrayBuilder, 'UShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ByteArrayBuilder, 'ByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UByteArrayBuilder, 'UByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(BooleanArrayBuilder, 'BooleanArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(FloatSerializer, 'FloatSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(LongSerializer, 'LongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor_0, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(ByteSerializer, 'ByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ShortSerializer, 'ShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharSerializer, 'CharSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UnitSerializer, 'UnitSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForClass(MapEntrySerializer$MapEntry, 'MapEntry', VOID, VOID, [Map$Entry]);
  initMetadataForClass(KeyValueSerializer, 'KeyValueSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(MapEntrySerializer_0, 'MapEntrySerializer', VOID, KeyValueSerializer);
  initMetadataForClass(PairSerializer_0, 'PairSerializer', VOID, KeyValueSerializer);
  initMetadataForClass(TripleSerializer_0, 'TripleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ULongSerializer, 'ULongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UIntSerializer, 'UIntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UByteSerializer, 'UByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UShortSerializer, 'UShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(ContextualProvider, 'ContextualProvider');
  initMetadataForClass(ContextualProvider$Argless, 'Argless', VOID, ContextualProvider);
  initMetadataForClass(ContextualProvider$WithTypeArguments, 'WithTypeArguments', VOID, ContextualProvider);
  function contextual(kClass, serializer) {
    return this.t15(kClass, SerializersModuleCollector$SerializersModuleCollector$contextual$lambda(serializer));
  }
  initMetadataForInterface(SerializersModuleCollector, 'SerializersModuleCollector');
  initMetadataForClass(SerializersModuleBuilder, 'SerializersModuleBuilder', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForClass(SerializerAlreadyRegisteredException, 'SerializerAlreadyRegisteredException', VOID, IllegalArgumentException);
  initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
  initMetadataForClass(createCache$1);
  initMetadataForClass(createParametrizedCache$1);
  //endregion
  function KSerializer() {
  }
  function DeserializationStrategy() {
  }
  function findPolymorphicSerializer(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.sp(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(klassName, _this__u8e3s4.tp());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.cq('type', serializer_0(StringCompanionObject$instance).qp());
      $this$buildSerialDescriptor.cq('value', buildSerialDescriptor('kotlinx.serialization.Polymorphic<' + this$0.dq_1.o() + '>', SerialKind$CONTEXTUAL$getInstance(), []));
      $this$buildSerialDescriptor.wp_1 = this$0.eq_1;
      return Unit$instance;
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this$0) {
    return function () {
      var tmp = PolymorphicKind$OPEN$getInstance();
      return withContext(buildSerialDescriptor('kotlinx.serialization.Polymorphic', tmp, [], PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0)), this$0.dq_1);
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz() {
    return constructCallableReference(function (p0) {
      return p0.qp();
    }, 1, 0, 1);
  }
  function PolymorphicSerializer(baseClass) {
    AbstractPolymorphicSerializer.call(this);
    this.dq_1 = baseClass;
    this.eq_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.fq_1 = lazy(tmp, PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this));
  }
  protoOf(PolymorphicSerializer).tp = function () {
    return this.dq_1;
  };
  protoOf(PolymorphicSerializer).qp = function () {
    var tmp0 = this.fq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz(), null);
    return tmp0.n1();
  };
  protoOf(PolymorphicSerializer).toString = function () {
    return 'kotlinx.serialization.PolymorphicSerializer(baseClass: ' + toString(this.dq_1) + ')';
  };
  function UnknownFieldException$UnknownFieldException_init_$Init$(index, $this) {
    UnknownFieldException.call($this, 'An unknown field for index ' + index);
    return $this;
  }
  function UnknownFieldException$UnknownFieldException_init_$Create$(index) {
    var tmp = UnknownFieldException$UnknownFieldException_init_$Init$(index, objectCreate(protoOf(UnknownFieldException)));
    captureStack(tmp, UnknownFieldException$UnknownFieldException_init_$Create$);
    return tmp;
  }
  function UnknownFieldException(message) {
    SerializationException$SerializationException_init_$Init$_0(message, this);
    captureStack(this, UnknownFieldException);
  }
  function MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, $this) {
    var tmp0_message = missingFields.d1() === 1 ? "Field '" + missingFields.h1(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing";
    MissingFieldException.call($this, tmp0_message, null, missingFields, serialName);
    return $this;
  }
  function MissingFieldException$MissingFieldException_init_$Create$(missingFields, serialName) {
    var tmp = MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, objectCreate(protoOf(MissingFieldException)));
    captureStack(tmp, MissingFieldException$MissingFieldException_init_$Create$);
    return tmp;
  }
  function MissingFieldException(message, cause, missingFields, serialName) {
    SerializationException$SerializationException_init_$Init$_1(message, cause, this);
    captureStack(this, MissingFieldException);
    this.gq_1 = missingFields;
    this.hq_1 = serialName;
  }
  protoOf(MissingFieldException).iq = function (newMessage) {
    return new MissingFieldException(newMessage, this, this.gq_1, this.hq_1);
  };
  function SerializationException$SerializationException_init_$Init$($this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$($this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$() {
    var tmp = SerializationException$SerializationException_init_$Init$(objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_0(message, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$_0(message) {
    var tmp = SerializationException$SerializationException_init_$Init$_0(message, objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$_0);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_1(message, cause, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_1(message, cause, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException() {
    captureStack(this, SerializationException);
  }
  function serializer(_this__u8e3s4, type) {
    var tmp0_elvis_lhs = serializerByKTypeImpl(_this__u8e3s4, type, true);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      platformSpecificSerializerNotRegistered(kclass(type));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function serializerByKTypeImpl(_this__u8e3s4, type, failOnMissingTypeArgSerializer) {
    var rootClass = kclass(type);
    var isNullable = type.l();
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.k();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = typeOrThrow(item);
      destination.c1(tmp$ret$2);
    }
    var typeArguments = destination;
    var tmp;
    if (typeArguments.r()) {
      var tmp_0;
      if (isInterface_0(rootClass) && !(_this__u8e3s4.kq(rootClass) == null)) {
        tmp_0 = null;
      } else {
        tmp_0 = findCachedSerializer(rootClass, isNullable);
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (_this__u8e3s4.jq()) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.Result.getOrNull' call
        var this_1 = findParametrizedCachedSerializer(rootClass, typeArguments, isNullable);
        tmp_1 = Result$__get_isFailure__impl__57ml9p(this_1) ? null : Result$__get_value__impl__988e58(this_1);
      }
      tmp = tmp_1;
    }
    var cachedSerializer = tmp;
    if (!(cachedSerializer == null))
      return cachedSerializer;
    var tmp_2;
    if (typeArguments.r()) {
      var tmp0_elvis_lhs = serializerOrNull(rootClass);
      var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? _this__u8e3s4.kq(rootClass) : tmp0_elvis_lhs;
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_3 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      tmp_2 = tmp_3;
    } else {
      var tmp2_elvis_lhs = serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer);
      var tmp_4;
      if (tmp2_elvis_lhs == null) {
        return null;
      } else {
        tmp_4 = tmp2_elvis_lhs;
      }
      var serializers = tmp_4;
      var tmp3_elvis_lhs = parametrizedSerializerOrNull(rootClass, serializers, serializerByKTypeImpl$lambda(typeArguments));
      var tmp4_elvis_lhs = tmp3_elvis_lhs == null ? _this__u8e3s4.lq(rootClass, serializers) : tmp3_elvis_lhs;
      var tmp_5;
      if (tmp4_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_5 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_5 = tmp4_elvis_lhs;
      }
      tmp_2 = tmp_5;
    }
    var contextualSerializer = tmp_2;
    var tmp_6;
    if (contextualSerializer == null) {
      tmp_6 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_6 = isInterface(contextualSerializer, KSerializer) ? contextualSerializer : THROW_CCE();
    }
    var tmp6_safe_receiver = tmp_6;
    return tmp6_safe_receiver == null ? null : nullable(tmp6_safe_receiver, isNullable);
  }
  function serializerOrNull(_this__u8e3s4) {
    var tmp0_elvis_lhs = compiledSerializerImpl(_this__u8e3s4);
    return tmp0_elvis_lhs == null ? builtinSerializerOrNull(_this__u8e3s4) : tmp0_elvis_lhs;
  }
  function serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer) {
    var tmp;
    if (failOnMissingTypeArgSerializer) {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s = typeArguments.t();
      while (_iterator__ex2g4s.u()) {
        var item = _iterator__ex2g4s.v();
        var tmp$ret$2 = serializer(_this__u8e3s4, item);
        destination.c1(tmp$ret$2);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s_0 = typeArguments.t();
      while (_iterator__ex2g4s_0.u()) {
        var item_0 = _iterator__ex2g4s_0.v();
        var tmp0_elvis_lhs = serializerOrNull_0(_this__u8e3s4, item_0);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          return null;
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        var tmp$ret$5 = tmp_0;
        destination_0.c1(tmp$ret$5);
      }
      tmp = destination_0;
    }
    var serializers = tmp;
    return serializers;
  }
  function parametrizedSerializerOrNull(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp0_elvis_lhs = builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray);
    return tmp0_elvis_lhs == null ? compiledParametrizedSerializer(_this__u8e3s4, serializers) : tmp0_elvis_lhs;
  }
  function nullable(_this__u8e3s4, shouldBeNullable) {
    if (shouldBeNullable)
      return get_nullable(_this__u8e3s4);
    return isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
  }
  function serializerOrNull_0(_this__u8e3s4, type) {
    return serializerByKTypeImpl(_this__u8e3s4, type, false);
  }
  function builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp;
    if (_this__u8e3s4.equals(getKClass(Collection)) || _this__u8e3s4.equals(getKClass(KtList)) || (_this__u8e3s4.equals(getKClass(KtMutableList)) || _this__u8e3s4.equals(getKClass(ArrayList)))) {
      tmp = new ArrayListSerializer(serializers.h1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashSet))) {
      tmp = new HashSetSerializer(serializers.h1(0));
    } else if (_this__u8e3s4.equals(getKClass(KtSet)) || (_this__u8e3s4.equals(getKClass(KtMutableSet)) || _this__u8e3s4.equals(getKClass(LinkedHashSet)))) {
      tmp = new LinkedHashSetSerializer(serializers.h1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashMap))) {
      tmp = new HashMapSerializer(serializers.h1(0), serializers.h1(1));
    } else if (_this__u8e3s4.equals(getKClass(KtMap)) || (_this__u8e3s4.equals(getKClass(KtMutableMap)) || _this__u8e3s4.equals(getKClass(LinkedHashMap)))) {
      tmp = new LinkedHashMapSerializer(serializers.h1(0), serializers.h1(1));
    } else if (_this__u8e3s4.equals(getKClass(Map$Entry))) {
      tmp = MapEntrySerializer(serializers.h1(0), serializers.h1(1));
    } else if (_this__u8e3s4.equals(getKClass(Pair))) {
      tmp = PairSerializer(serializers.h1(0), serializers.h1(1));
    } else if (_this__u8e3s4.equals(getKClass(Triple))) {
      tmp = TripleSerializer(serializers.h1(0), serializers.h1(1), serializers.h1(2));
    } else {
      var tmp_0;
      if (isReferenceArray(_this__u8e3s4)) {
        var tmp_1 = ensureNotNull(elementClassifierIfArray());
        tmp_0 = ArraySerializer(isInterface(tmp_1, KClass) ? tmp_1 : THROW_CCE(), serializers.h1(0));
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function compiledParametrizedSerializer(_this__u8e3s4, serializers) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(serializers);
    return constructSerializerForGivenTypeArgs(_this__u8e3s4, tmp$ret$0.slice());
  }
  function serializerByKTypeImpl$lambda($typeArguments) {
    return function () {
      return $typeArguments.h1(0).j();
    };
  }
  function get_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE;
  }
  var SERIALIZERS_CACHE;
  function get_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE_NULLABLE;
  }
  var SERIALIZERS_CACHE_NULLABLE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  function findCachedSerializer(clazz, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp0_safe_receiver = get_SERIALIZERS_CACHE().mq(clazz);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlinx.serialization.internal.cast' call
        tmp_0 = isInterface(tmp0_safe_receiver, KSerializer) ? tmp0_safe_receiver : THROW_CCE();
      }
      tmp = tmp_0;
    } else {
      tmp = get_SERIALIZERS_CACHE_NULLABLE().mq(clazz);
    }
    return tmp;
  }
  function findParametrizedCachedSerializer(clazz, types, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp_0 = get_PARAMETRIZED_SERIALIZERS_CACHE().nq(clazz, types);
      tmp = new Result(tmp_0) instanceof Result ? tmp_0 : THROW_CCE();
    } else {
      tmp = get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE().nq(clazz, types);
    }
    return tmp;
  }
  function SERIALIZERS_CACHE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SERIALIZERS_CACHE_NULLABLE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp1_safe_receiver = tmp;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : get_nullable(tmp1_safe_receiver);
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_0 = isInterface(tmp2_safe_receiver, KSerializer) ? tmp2_safe_receiver : THROW_CCE();
    }
    return tmp_0;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    return parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda(types));
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda($types) {
    return function () {
      return $types.h1(0).j();
    };
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    var tmp0_safe_receiver = parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda(types));
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_nullable(tmp0_safe_receiver);
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp = isInterface(tmp1_safe_receiver, KSerializer) ? tmp1_safe_receiver : THROW_CCE();
    }
    return tmp;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda($types) {
    return function () {
      return $types.h1(0).j();
    };
  }
  var properties_initialized_SerializersCache_kt_q8kf25;
  function _init_properties_SerializersCache_kt__hgwi2p() {
    var state = properties_initialized_SerializersCache_kt_q8kf25;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersCache_kt_q8kf25 = 0;
    try {
      SERIALIZERS_CACHE = createCache(SERIALIZERS_CACHE$lambda);
      SERIALIZERS_CACHE_NULLABLE = createCache(SERIALIZERS_CACHE_NULLABLE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersCache_kt_q8kf25 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.qp().oq()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function serializer_0(_this__u8e3s4) {
    return StringSerializer$getInstance();
  }
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
  }
  function serializer_1(_this__u8e3s4) {
    return ULongSerializer$getInstance();
  }
  function serializer_2(_this__u8e3s4) {
    return UIntSerializer$getInstance();
  }
  function serializer_3(_this__u8e3s4) {
    return UByteSerializer$getInstance();
  }
  function serializer_4(_this__u8e3s4) {
    return UShortSerializer$getInstance();
  }
  function MapEntrySerializer(keySerializer, valueSerializer) {
    return new MapEntrySerializer_0(keySerializer, valueSerializer);
  }
  function PairSerializer(keySerializer, valueSerializer) {
    return new PairSerializer_0(keySerializer, valueSerializer);
  }
  function TripleSerializer(aSerializer, bSerializer, cSerializer) {
    return new TripleSerializer_0(aSerializer, bSerializer, cSerializer);
  }
  function ArraySerializer(kClass, elementSerializer) {
    return new ReferenceArraySerializer(kClass, elementSerializer);
  }
  function serializer_5(_this__u8e3s4) {
    return LongSerializer$getInstance();
  }
  function serializer_6(_this__u8e3s4) {
    return IntSerializer$getInstance();
  }
  function serializer_7(_this__u8e3s4) {
    return ByteSerializer$getInstance();
  }
  function serializer_8(_this__u8e3s4) {
    return ShortSerializer$getInstance();
  }
  function serializer_9(_this__u8e3s4) {
    return CharSerializer$getInstance();
  }
  function CharArraySerializer() {
    return CharArraySerializer$getInstance();
  }
  function serializer_10(_this__u8e3s4) {
    return DoubleSerializer$getInstance();
  }
  function DoubleArraySerializer() {
    return DoubleArraySerializer$getInstance();
  }
  function serializer_11(_this__u8e3s4) {
    return FloatSerializer$getInstance();
  }
  function FloatArraySerializer() {
    return FloatArraySerializer$getInstance();
  }
  function LongArraySerializer() {
    return LongArraySerializer$getInstance();
  }
  function ULongArraySerializer() {
    return ULongArraySerializer$getInstance();
  }
  function IntArraySerializer() {
    return IntArraySerializer$getInstance();
  }
  function UIntArraySerializer() {
    return UIntArraySerializer$getInstance();
  }
  function ShortArraySerializer() {
    return ShortArraySerializer$getInstance();
  }
  function UShortArraySerializer() {
    return UShortArraySerializer$getInstance();
  }
  function ByteArraySerializer() {
    return ByteArraySerializer$getInstance();
  }
  function UByteArraySerializer() {
    return UByteArraySerializer$getInstance();
  }
  function serializer_12(_this__u8e3s4) {
    return BooleanSerializer$getInstance();
  }
  function BooleanArraySerializer() {
    return BooleanArraySerializer$getInstance();
  }
  function serializer_13(_this__u8e3s4) {
    return UnitSerializer$getInstance();
  }
  function NothingSerializer() {
    return NothingSerializer$getInstance();
  }
  function serializer_14(_this__u8e3s4) {
    return DurationSerializer$getInstance();
  }
  function serializer_15(_this__u8e3s4) {
    return InstantSerializer$getInstance();
  }
  function serializer_16(_this__u8e3s4) {
    return UuidSerializer$getInstance();
  }
  function getContextualDescriptor(_this__u8e3s4, descriptor) {
    var tmp0_safe_receiver = get_capturedKClass(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_safe_receiver_0 = _this__u8e3s4.kq(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.qp();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.tq_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.pq_1);
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function ContextDescriptor(original, kClass) {
    this.sq_1 = original;
    this.tq_1 = kClass;
    this.uq_1 = this.sq_1.vq() + '<' + this.tq_1.o() + '>';
  }
  protoOf(ContextDescriptor).vq = function () {
    return this.uq_1;
  };
  protoOf(ContextDescriptor).equals = function (other) {
    var tmp0_elvis_lhs = other instanceof ContextDescriptor ? other : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var another = tmp;
    return equals(this.sq_1, another.sq_1) && another.tq_1.equals(this.tq_1);
  };
  protoOf(ContextDescriptor).hashCode = function () {
    var result = this.tq_1.hashCode();
    result = imul(31, result) + getStringHashCode(this.uq_1) | 0;
    return result;
  };
  protoOf(ContextDescriptor).toString = function () {
    return 'ContextDescriptor(kClass: ' + toString(this.tq_1) + ', original: ' + toString(this.sq_1) + ')';
  };
  protoOf(ContextDescriptor).wq = function () {
    return this.sq_1.wq();
  };
  protoOf(ContextDescriptor).oq = function () {
    return this.sq_1.oq();
  };
  protoOf(ContextDescriptor).xq = function () {
    return this.sq_1.xq();
  };
  protoOf(ContextDescriptor).yq = function () {
    return this.sq_1.yq();
  };
  protoOf(ContextDescriptor).zq = function () {
    return this.sq_1.zq();
  };
  protoOf(ContextDescriptor).ar = function (index) {
    return this.sq_1.ar(index);
  };
  protoOf(ContextDescriptor).br = function (name) {
    return this.sq_1.br(name);
  };
  protoOf(ContextDescriptor).cr = function (index) {
    return this.sq_1.cr(index);
  };
  protoOf(ContextDescriptor).dr = function (index) {
    return this.sq_1.dr(index);
  };
  protoOf(ContextDescriptor).er = function (index) {
    return this.sq_1.er(index);
  };
  function withContext(_this__u8e3s4, context) {
    return new ContextDescriptor(_this__u8e3s4, context);
  }
  function SerialDescriptor() {
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementNames$$inlined$Iterable$1(_this__u8e3s4);
  }
  function get_elementDescriptors(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementDescriptors$$inlined$Iterable$1(_this__u8e3s4);
  }
  function elementNames$1($this_elementNames) {
    this.gr_1 = $this_elementNames;
    this.fr_1 = $this_elementNames.yq();
  }
  protoOf(elementNames$1).u = function () {
    return this.fr_1 > 0;
  };
  protoOf(elementNames$1).v = function () {
    var tmp = this.gr_1.yq();
    var _unary__edvuaz = this.fr_1;
    this.fr_1 = _unary__edvuaz - 1 | 0;
    return this.gr_1.ar(tmp - _unary__edvuaz | 0);
  };
  function elementNames$$inlined$Iterable$1($this_elementNames) {
    this.hr_1 = $this_elementNames;
  }
  protoOf(elementNames$$inlined$Iterable$1).t = function () {
    return new elementNames$1(this.hr_1);
  };
  function elementDescriptors$1($this_elementDescriptors) {
    this.jr_1 = $this_elementDescriptors;
    this.ir_1 = $this_elementDescriptors.yq();
  }
  protoOf(elementDescriptors$1).u = function () {
    return this.ir_1 > 0;
  };
  protoOf(elementDescriptors$1).v = function () {
    var tmp = this.jr_1.yq();
    var _unary__edvuaz = this.ir_1;
    this.ir_1 = _unary__edvuaz - 1 | 0;
    return this.jr_1.dr(tmp - _unary__edvuaz | 0);
  };
  function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
    this.kr_1 = $this_elementDescriptors;
  }
  protoOf(elementDescriptors$$inlined$Iterable$1).t = function () {
    return new elementDescriptors$1(this.kr_1);
  };
  function buildClassSerialDescriptor(serialName, typeParameters, builderAction) {
    var tmp;
    if (builderAction === VOID) {
      tmp = buildClassSerialDescriptor$lambda;
    } else {
      tmp = builderAction;
    }
    builderAction = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builderAction(sdBuilder);
    return new SerialDescriptorImpl(serialName, StructureKind$CLASS$getInstance(), sdBuilder.xp_1.d1(), toList(typeParameters), sdBuilder);
  }
  function PrimitiveSerialDescriptor(serialName, kind) {
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return PrimitiveDescriptorSafe(serialName, kind);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.up_1 = serialName;
    this.vp_1 = false;
    this.wp_1 = emptyList();
    this.xp_1 = ArrayList$ArrayList_init_$Create$_0();
    this.yp_1 = HashSet$HashSet_init_$Create$();
    this.zp_1 = ArrayList$ArrayList_init_$Create$_0();
    this.aq_1 = ArrayList$ArrayList_init_$Create$_0();
    this.bq_1 = ArrayList$ArrayList_init_$Create$_0();
  }
  protoOf(ClassSerialDescriptorBuilder).lr = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    if (!this.yp_1.c1(elementName)) {
      var message = "Element with name '" + elementName + "' is already registered in " + this.up_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.xp_1.c1(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.zp_1.c1(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.aq_1.c1(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.bq_1.c1(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).cq = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.lr(elementName, descriptor, annotations, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.lr.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
    var tmp;
    if (builder === VOID) {
      tmp = buildSerialDescriptor$lambda;
    } else {
      tmp = builder;
    }
    builder = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!!equals(kind, StructureKind$CLASS$getInstance())) {
      var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builder(sdBuilder);
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.xp_1.d1(), toList(typeParameters), sdBuilder);
  }
  function SerialDescriptorImpl$_get__hashCode__18ueju($this) {
    var tmp0 = $this.xr_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm(), null);
    return tmp0.n1();
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.wr_1);
    };
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm() {
    return constructCallableReference(function (p0) {
      return SerialDescriptorImpl$_get__hashCode__18ueju(p0);
    }, 1, 0, 2);
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.mr_1 = serialName;
    this.nr_1 = kind;
    this.or_1 = elementsCount;
    this.pr_1 = builder.wp_1;
    this.qr_1 = toHashSet(builder.xp_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.xp_1;
    this.rr_1 = copyToArray(this_0);
    this.sr_1 = compactArray(builder.zp_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.aq_1;
    this.tr_1 = copyToArray(this_1);
    this.ur_1 = toBooleanArray(builder.bq_1);
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.rr_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s = this_2.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$4 = to(item.vf_1, item.uf_1);
      destination.c1(tmp$ret$4);
    }
    this.vr_1 = toMap(destination);
    this.wr_1 = compactArray(typeParameters);
    this.xr_1 = lazy_0(SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).vq = function () {
    return this.mr_1;
  };
  protoOf(SerialDescriptorImpl).wq = function () {
    return this.nr_1;
  };
  protoOf(SerialDescriptorImpl).yq = function () {
    return this.or_1;
  };
  protoOf(SerialDescriptorImpl).zq = function () {
    return this.pr_1;
  };
  protoOf(SerialDescriptorImpl).yr = function () {
    return this.qr_1;
  };
  protoOf(SerialDescriptorImpl).ar = function (index) {
    return getChecked(this.rr_1, index);
  };
  protoOf(SerialDescriptorImpl).br = function (name) {
    var tmp0_elvis_lhs = this.vr_1.s2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).cr = function (index) {
    return getChecked(this.tr_1, index);
  };
  protoOf(SerialDescriptorImpl).dr = function (index) {
    return getChecked(this.sr_1, index);
  };
  protoOf(SerialDescriptorImpl).er = function (index) {
    return getChecked_0(this.ur_1, index);
  };
  protoOf(SerialDescriptorImpl).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof SerialDescriptorImpl)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.vq() === other.vq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.wr_1, other.wr_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.yq() === other.yq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.yq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.dr(index).vq() === other.dr(index).vq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.dr(index).wq(), other.dr(index).wq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(SerialDescriptorImpl).hashCode = function () {
    return SerialDescriptorImpl$_get__hashCode__18ueju(this);
  };
  protoOf(SerialDescriptorImpl).toString = function () {
    return toStringImpl(this);
  };
  function buildClassSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function buildSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var PrimitiveKind$BOOLEAN$instance;
  function PrimitiveKind$BOOLEAN$getInstance() {
    if (PrimitiveKind$BOOLEAN$instance == null)
      new PrimitiveKind$BOOLEAN();
    return PrimitiveKind$BOOLEAN$instance;
  }
  var PrimitiveKind$BYTE$instance;
  function PrimitiveKind$BYTE$getInstance() {
    if (PrimitiveKind$BYTE$instance == null)
      new PrimitiveKind$BYTE();
    return PrimitiveKind$BYTE$instance;
  }
  var PrimitiveKind$CHAR$instance;
  function PrimitiveKind$CHAR$getInstance() {
    if (PrimitiveKind$CHAR$instance == null)
      new PrimitiveKind$CHAR();
    return PrimitiveKind$CHAR$instance;
  }
  var PrimitiveKind$SHORT$instance;
  function PrimitiveKind$SHORT$getInstance() {
    if (PrimitiveKind$SHORT$instance == null)
      new PrimitiveKind$SHORT();
    return PrimitiveKind$SHORT$instance;
  }
  var PrimitiveKind$INT$instance;
  function PrimitiveKind$INT$getInstance() {
    if (PrimitiveKind$INT$instance == null)
      new PrimitiveKind$INT();
    return PrimitiveKind$INT$instance;
  }
  var PrimitiveKind$LONG$instance;
  function PrimitiveKind$LONG$getInstance() {
    if (PrimitiveKind$LONG$instance == null)
      new PrimitiveKind$LONG();
    return PrimitiveKind$LONG$instance;
  }
  var PrimitiveKind$FLOAT$instance;
  function PrimitiveKind$FLOAT$getInstance() {
    if (PrimitiveKind$FLOAT$instance == null)
      new PrimitiveKind$FLOAT();
    return PrimitiveKind$FLOAT$instance;
  }
  var PrimitiveKind$DOUBLE$instance;
  function PrimitiveKind$DOUBLE$getInstance() {
    if (PrimitiveKind$DOUBLE$instance == null)
      new PrimitiveKind$DOUBLE();
    return PrimitiveKind$DOUBLE$instance;
  }
  var PrimitiveKind$STRING$instance;
  function PrimitiveKind$STRING$getInstance() {
    if (PrimitiveKind$STRING$instance == null)
      new PrimitiveKind$STRING();
    return PrimitiveKind$STRING$instance;
  }
  function PrimitiveKind$BOOLEAN() {
    PrimitiveKind$BOOLEAN$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$BYTE() {
    PrimitiveKind$BYTE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$CHAR() {
    PrimitiveKind$CHAR$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$SHORT() {
    PrimitiveKind$SHORT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$INT() {
    PrimitiveKind$INT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$LONG() {
    PrimitiveKind$LONG$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$FLOAT() {
    PrimitiveKind$FLOAT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$DOUBLE() {
    PrimitiveKind$DOUBLE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$STRING() {
    PrimitiveKind$STRING$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind() {
    SerialKind.call(this);
  }
  var PolymorphicKind$SEALED$instance;
  function PolymorphicKind$SEALED$getInstance() {
    if (PolymorphicKind$SEALED$instance == null)
      new PolymorphicKind$SEALED();
    return PolymorphicKind$SEALED$instance;
  }
  var PolymorphicKind$OPEN$instance;
  function PolymorphicKind$OPEN$getInstance() {
    if (PolymorphicKind$OPEN$instance == null)
      new PolymorphicKind$OPEN();
    return PolymorphicKind$OPEN$instance;
  }
  function PolymorphicKind$SEALED() {
    PolymorphicKind$SEALED$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind$OPEN() {
    PolymorphicKind$OPEN$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind() {
    SerialKind.call(this);
  }
  var SerialKind$ENUM$instance;
  function SerialKind$ENUM$getInstance() {
    if (SerialKind$ENUM$instance == null)
      new SerialKind$ENUM();
    return SerialKind$ENUM$instance;
  }
  var SerialKind$CONTEXTUAL$instance;
  function SerialKind$CONTEXTUAL$getInstance() {
    if (SerialKind$CONTEXTUAL$instance == null)
      new SerialKind$CONTEXTUAL();
    return SerialKind$CONTEXTUAL$instance;
  }
  function SerialKind$ENUM() {
    SerialKind$ENUM$instance = this;
    SerialKind.call(this);
  }
  function SerialKind$CONTEXTUAL() {
    SerialKind$CONTEXTUAL$instance = this;
    SerialKind.call(this);
  }
  function SerialKind() {
  }
  protoOf(SerialKind).toString = function () {
    return ensureNotNull(getKClassFromExpression(this).o());
  };
  protoOf(SerialKind).hashCode = function () {
    return getStringHashCode(this.toString());
  };
  var StructureKind$CLASS$instance;
  function StructureKind$CLASS$getInstance() {
    if (StructureKind$CLASS$instance == null)
      new StructureKind$CLASS();
    return StructureKind$CLASS$instance;
  }
  var StructureKind$LIST$instance;
  function StructureKind$LIST$getInstance() {
    if (StructureKind$LIST$instance == null)
      new StructureKind$LIST();
    return StructureKind$LIST$instance;
  }
  var StructureKind$MAP$instance;
  function StructureKind$MAP$getInstance() {
    if (StructureKind$MAP$instance == null)
      new StructureKind$MAP();
    return StructureKind$MAP$instance;
  }
  var StructureKind$OBJECT$instance;
  function StructureKind$OBJECT$getInstance() {
    if (StructureKind$OBJECT$instance == null)
      new StructureKind$OBJECT();
    return StructureKind$OBJECT$instance;
  }
  function StructureKind$CLASS() {
    StructureKind$CLASS$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$LIST() {
    StructureKind$LIST$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$MAP() {
    StructureKind$MAP$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$OBJECT() {
    StructureKind$OBJECT$instance = this;
    StructureKind.call(this);
  }
  function StructureKind() {
    SerialKind.call(this);
  }
  var AbstractDecoder$static_init_state;
  function AbstractDecoder$static_init() {
    var state = AbstractDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractDecoder);
    }
    AbstractDecoder$static_init_state = 0;
  }
  function AbstractDecoder() {
    AbstractDecoder$static_init();
  }
  protoOf(AbstractDecoder).zr = function () {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).as = function () {
    return true;
  };
  protoOf(AbstractDecoder).bs = function () {
    return null;
  };
  protoOf(AbstractDecoder).cs = function () {
    var tmp = this.zr();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ds = function () {
    var tmp = this.zr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).es = function () {
    var tmp = this.zr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).fs = function () {
    var tmp = this.zr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).gs = function () {
    var tmp = this.zr();
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).hs = function () {
    var tmp = this.zr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).is = function () {
    var tmp = this.zr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).js = function () {
    var tmp = this.zr();
    return tmp instanceof Char ? tmp.x1_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).ks = function () {
    var tmp = this.zr();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ls = function (enumDescriptor) {
    var tmp = this.zr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ms = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).ns = function (deserializer, previousValue) {
    return this.os(deserializer);
  };
  protoOf(AbstractDecoder).ps = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).qs = function (descriptor) {
  };
  protoOf(AbstractDecoder).rs = function (descriptor, index) {
    return this.cs();
  };
  protoOf(AbstractDecoder).ss = function (descriptor, index) {
    return this.ds();
  };
  protoOf(AbstractDecoder).ts = function (descriptor, index) {
    return this.es();
  };
  protoOf(AbstractDecoder).us = function (descriptor, index) {
    return this.fs();
  };
  protoOf(AbstractDecoder).vs = function (descriptor, index) {
    return this.gs();
  };
  protoOf(AbstractDecoder).ws = function (descriptor, index) {
    return this.hs();
  };
  protoOf(AbstractDecoder).xs = function (descriptor, index) {
    return this.is();
  };
  protoOf(AbstractDecoder).ys = function (descriptor, index) {
    return this.js();
  };
  protoOf(AbstractDecoder).zs = function (descriptor, index) {
    return this.ks();
  };
  protoOf(AbstractDecoder).at = function (descriptor, index) {
    return this.ms(descriptor.dr(index));
  };
  protoOf(AbstractDecoder).bt = function (descriptor, index, deserializer, previousValue) {
    return this.ns(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).dt = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.qp().oq();
    var tmp;
    if (isNullabilitySupported || this.as()) {
      tmp = this.ns(deserializer, previousValue);
    } else {
      tmp = this.bs();
    }
    return tmp;
  };
  function Decoder() {
  }
  function CompositeDecoder() {
  }
  function AbstractPolymorphicSerializer$decodeSequentially($this, compositeDecoder) {
    var klassName = compositeDecoder.zs($this.qp(), 0);
    var serializer = findPolymorphicSerializer($this, compositeDecoder, klassName);
    return compositeDecoder.ct($this.qp(), 1, serializer);
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).rp = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.qp();
    var composite = decoder.ps(descriptor);
    var tmp$ret$1;
    $l$block: {
      var klassName = null;
      var value = null;
      if (composite.ft()) {
        tmp$ret$1 = AbstractPolymorphicSerializer$decodeSequentially(this, composite);
        break $l$block;
      }
      mainLoop: while (true) {
        var index = composite.gt(this.qp());
        switch (index) {
          case -1:
            break mainLoop;
          case 0:
            klassName = composite.zs(this.qp(), index);
            break;
          case 1:
            var tmp0 = klassName;
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.requireNotNull' call
              if (tmp0 == null) {
                var message = 'Cannot read polymorphic value before its type token';
                throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
              } else {
                tmp$ret$2 = tmp0;
                break $l$block_0;
              }
            }

            klassName = tmp$ret$2;
            var serializer = findPolymorphicSerializer(this, composite, klassName);
            value = composite.ct(this.qp(), index, serializer);
            break;
          default:
            var tmp0_elvis_lhs = klassName;
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index in polymorphic deserialization of ' + (tmp0_elvis_lhs == null ? 'unknown class' : tmp0_elvis_lhs) + ('\n Expected 0, 1 or DECODE_DONE(-1), but found ' + index));
        }
      }
      var tmp0_0 = value;
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.requireNotNull' call
        if (tmp0_0 == null) {
          var message_0 = 'Polymorphic value has not been read for class ' + klassName;
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
        } else {
          tmp$ret$4 = tmp0_0;
          break $l$block_1;
        }
      }
      var tmp = tmp$ret$4;
      tmp$ret$1 = !(tmp == null) ? tmp : THROW_CCE();
    }
    var result = tmp$ret$1;
    composite.qs(descriptor);
    return result;
  };
  protoOf(AbstractPolymorphicSerializer).sp = function (decoder, klassName) {
    return decoder.et().it(this.tp(), klassName);
  };
  function throwSubtypeNotRegistered(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.o() + "'";
    throw SerializationException$SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.o() + "' has to be sealed and '@Serializable'."));
  }
  var NothingSerializer$instance;
  function NothingSerializer$getInstance() {
    if (NothingSerializer$instance == null)
      new NothingSerializer_0();
    return NothingSerializer$instance;
  }
  function NothingSerializer_0() {
    NothingSerializer$instance = this;
    this.jt_1 = NothingSerialDescriptor$getInstance();
  }
  protoOf(NothingSerializer_0).qp = function () {
    return this.jt_1;
  };
  protoOf(NothingSerializer_0).rp = function (decoder) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' does not have instances");
  };
  var DurationSerializer$instance;
  function DurationSerializer$getInstance() {
    if (DurationSerializer$instance == null)
      new DurationSerializer();
    return DurationSerializer$instance;
  }
  function DurationSerializer() {
    DurationSerializer$instance = this;
    this.kt_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', PrimitiveKind$STRING$getInstance());
  }
  protoOf(DurationSerializer).qp = function () {
    return this.kt_1;
  };
  protoOf(DurationSerializer).lt = function (decoder) {
    return Duration$Companion$getInstance().em(decoder.ks());
  };
  protoOf(DurationSerializer).rp = function (decoder) {
    return new Duration(this.lt(decoder));
  };
  var InstantSerializer$instance;
  function InstantSerializer$getInstance() {
    if (InstantSerializer$instance == null)
      new InstantSerializer();
    return InstantSerializer$instance;
  }
  function InstantSerializer() {
    InstantSerializer$instance = this;
    this.mt_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Instant', PrimitiveKind$STRING$getInstance());
  }
  protoOf(InstantSerializer).qp = function () {
    return this.mt_1;
  };
  protoOf(InstantSerializer).rp = function (decoder) {
    return Instant$Companion$getInstance().rm(decoder.ks());
  };
  var UuidSerializer$instance;
  function UuidSerializer$getInstance() {
    if (UuidSerializer$instance == null)
      new UuidSerializer();
    return UuidSerializer$instance;
  }
  function UuidSerializer() {
    UuidSerializer$instance = this;
    this.nt_1 = new PrimitiveSerialDescriptor_0('kotlin.uuid.Uuid', PrimitiveKind$STRING$getInstance());
  }
  protoOf(UuidSerializer).qp = function () {
    return this.nt_1;
  };
  protoOf(UuidSerializer).rp = function (decoder) {
    return Uuid$Companion$getInstance().xn(decoder.ks());
  };
  function CachedNames() {
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).vq = function () {
    return 'kotlin.Array';
  };
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).vq = function () {
    return 'kotlin.collections.ArrayList';
  };
  function HashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(HashSetClassDesc).vq = function () {
    return 'kotlin.collections.HashSet';
  };
  function LinkedHashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(LinkedHashSetClassDesc).vq = function () {
    return 'kotlin.collections.LinkedHashSet';
  };
  function HashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.HashMap', keyDesc, valueDesc);
  }
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ListLikeDescriptor(elementDescriptor) {
    this.qt_1 = elementDescriptor;
    this.rt_1 = 1;
  }
  protoOf(ListLikeDescriptor).wq = function () {
    return StructureKind$LIST$getInstance();
  };
  protoOf(ListLikeDescriptor).yq = function () {
    return this.rt_1;
  };
  protoOf(ListLikeDescriptor).ar = function (index) {
    requireNonNegativeIndex(index, this.vq());
    return index.toString();
  };
  protoOf(ListLikeDescriptor).br = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(ListLikeDescriptor).er = function (index) {
    requireNonNegativeIndex(index, this.vq());
    return false;
  };
  protoOf(ListLikeDescriptor).cr = function (index) {
    requireNonNegativeIndex(index, this.vq());
    return emptyList();
  };
  protoOf(ListLikeDescriptor).dr = function (index) {
    requireNonNegativeIndex(index, this.vq());
    return this.qt_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.qt_1, other.qt_1) && this.vq() === other.vq())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.qt_1), 31) + getStringHashCode(this.vq()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.vq() + '(' + toString(this.qt_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.yt_1 = serialName;
    this.zt_1 = keyDescriptor;
    this.au_1 = valueDescriptor;
    this.bu_1 = 2;
  }
  protoOf(MapLikeDescriptor).vq = function () {
    return this.yt_1;
  };
  protoOf(MapLikeDescriptor).wq = function () {
    return StructureKind$MAP$getInstance();
  };
  protoOf(MapLikeDescriptor).yq = function () {
    return this.bu_1;
  };
  protoOf(MapLikeDescriptor).ar = function (index) {
    requireNonNegativeIndex(index, this.vq());
    return index.toString();
  };
  protoOf(MapLikeDescriptor).br = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(MapLikeDescriptor).er = function (index) {
    requireNonNegativeIndex(index, this.vq());
    return false;
  };
  protoOf(MapLikeDescriptor).cr = function (index) {
    requireNonNegativeIndex(index, this.vq());
    return emptyList();
  };
  protoOf(MapLikeDescriptor).dr = function (index) {
    requireNonNegativeIndex(index, this.vq());
    switch (index % 2 | 0) {
      case 0:
        var tmp = this.zt_1;
        break;
      case 1:
        tmp = this.au_1;
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unreached';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapLikeDescriptor))
      return false;
    if (!(this.vq() === other.vq()))
      return false;
    if (!equals(this.zt_1, other.zt_1))
      return false;
    if (!equals(this.au_1, other.au_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.vq());
    result = imul(31, result) + hashCode(this.zt_1) | 0;
    result = imul(31, result) + hashCode(this.au_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.vq() + '(' + toString(this.zt_1) + ', ' + toString(this.au_1) + ')';
  };
  function requireNonNegativeIndex(index, name) {
    if (index < 0)
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Illegal index ' + index + ', ' + name + ' expects only non-negative indices');
  }
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.eu_1 = primitive.vq() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).vq = function () {
    return this.eu_1;
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.gu_1 = kClass;
    this.hu_1 = new ArrayClassDesc(eSerializer.qp());
  }
  protoOf(ReferenceArraySerializer).qp = function () {
    return this.hu_1;
  };
  protoOf(ReferenceArraySerializer).iu = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.iu(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).ku = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ReferenceArraySerializer).lu = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(ReferenceArraySerializer).mu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.lu(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).nu = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.gu_1);
  };
  protoOf(ReferenceArraySerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.nu(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).pu = function (_this__u8e3s4, expectedSize) {
    var expectedCapacity = coerceAtLeast(expectedSize, 0);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedCapacity);
    addAll(this_0, _this__u8e3s4);
    return this_0;
  };
  protoOf(ReferenceArraySerializer).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.pu(isArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ReferenceArraySerializer).ru = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.x2(index, element);
  };
  protoOf(ReferenceArraySerializer).su = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ru(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.zu_1 = new ArrayListClassDesc(element.qp());
  }
  protoOf(ArrayListSerializer).qp = function () {
    return this.zu_1;
  };
  protoOf(ArrayListSerializer).ku = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ArrayListSerializer).av = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(ArrayListSerializer).mu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.av(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).bv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.bv(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).cv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof ArrayList) {
      // Inline function 'kotlin.also' call
      _this__u8e3s4.q5(expectedSize);
      return _this__u8e3s4;
    }
    if (expectedSize === _this__u8e3s4.d1())
      return ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(ArrayListSerializer).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.cv(isInterface(tmp, KtList) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ArrayListSerializer).dv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.x2(index, element);
  };
  protoOf(ArrayListSerializer).su = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.dv(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function HashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.hv_1 = new HashSetClassDesc(eSerializer.qp());
  }
  protoOf(HashSetSerializer).qp = function () {
    return this.hv_1;
  };
  protoOf(HashSetSerializer).ku = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashSet$HashSet_init_$Create$();
    return newHashSet(initialCapacityHint);
  };
  protoOf(HashSetSerializer).iv = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(HashSetSerializer).mu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.iv(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).jv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashSetSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.jv(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).kv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return HashSet$HashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashSet(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashSetSerializer).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.kv(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(HashSetSerializer).lv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(HashSetSerializer).su = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.lv(tmp instanceof HashSet ? tmp : THROW_CCE(), index, element);
  };
  function LinkedHashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.nv_1 = new LinkedHashSetClassDesc(eSerializer.qp());
  }
  protoOf(LinkedHashSetSerializer).qp = function () {
    return this.nv_1;
  };
  protoOf(LinkedHashSetSerializer).ku = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.linkedSetOf' call
      return LinkedHashSet$LinkedHashSet_init_$Create$();
    }
    return newLinkedHashSet(initialCapacityHint);
  };
  protoOf(LinkedHashSetSerializer).ov = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(LinkedHashSetSerializer).mu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ov(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).pv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashSetSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.pv(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).kv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return LinkedHashSet$LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashSet(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashSetSerializer).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.kv(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LinkedHashSetSerializer).qv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(LinkedHashSetSerializer).su = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.qv(tmp instanceof LinkedHashSet ? tmp : THROW_CCE(), index, element);
  };
  function HashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.tv_1 = new HashMapClassDesc(kSerializer.qp(), vSerializer.qp());
  }
  protoOf(HashMapSerializer).qp = function () {
    return this.tv_1;
  };
  protoOf(HashMapSerializer).uv = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(HashMapSerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).ku = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashMap$HashMap_init_$Create$();
    return newHashMap(initialCapacityHint);
  };
  protoOf(HashMapSerializer).vv = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.d1(), 2);
  };
  protoOf(HashMapSerializer).mu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vv(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).wv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashMapSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.wv(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).xv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return HashMap$HashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashMap(expectedSize);
    this_0.b3(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashMapSerializer).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.xv(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.ew_1 = new LinkedHashMapClassDesc(kSerializer.qp(), vSerializer.qp());
  }
  protoOf(LinkedHashMapSerializer).qp = function () {
    return this.ew_1;
  };
  protoOf(LinkedHashMapSerializer).uv = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(LinkedHashMapSerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).ku = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return LinkedHashMap$LinkedHashMap_init_$Create$();
    return newLinkedHashMap(initialCapacityHint);
  };
  protoOf(LinkedHashMapSerializer).fw = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.d1(), 2);
  };
  protoOf(LinkedHashMapSerializer).mu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.fw(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).gw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.gw(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).xv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return LinkedHashMap$LinkedHashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashMap(expectedSize);
    this_0.b3(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashMapSerializer).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.xv(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.tu_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).uu = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.vu(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).vu = function (decoder, index, builder, checkIndex) {
    this.su(builder, index, decoder.ct(this.qp(), index, this.tu_1));
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).fv = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(CollectionSerializer).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.fv(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  function newHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashSet$HashSet_init_$Create$_1(capacity);
  }
  function newLinkedHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashSet$LinkedHashSet_init_$Create$_1(capacity);
  }
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.yv_1 = keySerializer;
    this.zv_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).aw = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var progression = step(until(0, imul(size, 2)), 2);
    var inductionVariable = progression.q1_1;
    var last = progression.r1_1;
    var step_0 = progression.s1_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.bw(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).uu = function (decoder, builder, startIndex, size) {
    var tmp = ensureNotNull(builder);
    return this.aw(decoder, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).bw = function (decoder, index, builder, checkIndex) {
    var key = decoder.ct(this.qp(), index, this.yv_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.gt(this.qp());
      // Inline function 'kotlin.require' call
      if (!(this_0 === (index + 1 | 0))) {
        var message = 'Value must follow key in a map, index for key: ' + index + ', returned index for value: ' + this_0;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = this_0;
    } else {
      tmp = index + 1 | 0;
    }
    var vIndex = tmp;
    var tmp_0;
    var tmp_1;
    if (builder.q2(key)) {
      tmp_1 = !(this.zv_1.qp().wq() instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.bt(this.qp(), vIndex, this.zv_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.ct(this.qp(), vIndex, this.zv_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.z2(key, value);
  };
  protoOf(MapLikeSerializer).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.bw(decoder, index, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), checkIndex);
  };
  function newHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashMap$HashMap_init_$Create$_1(capacity);
  }
  function newLinkedHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashMap$LinkedHashMap_init_$Create$_1(capacity);
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).xu = function (decoder, previous) {
    var compositeDecoder = decoder.ps(this.qp());
    var expectedSize = compositeDecoder.ht(this.qp());
    // Inline function 'kotlin.require' call
    if (!(expectedSize >= -1)) {
      var message = 'Decoded collection size should be either non-negative, or -1 (meaning, unknown). Was: ' + expectedSize;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    if (!(previous == null)) {
      tmp = this.qu(previous, this.ju(previous) + coerceAtLeast(expectedSize, 0) | 0);
    } else {
      tmp = this.ku(expectedSize);
    }
    var builder = tmp;
    var startIndex = this.mu(builder);
    if (compositeDecoder.ft()) {
      this.uu(compositeDecoder, builder, startIndex, expectedSize);
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.gt(this.qp());
        if (index === -1)
          break $l$loop;
        this.wu(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.qs(this.qp());
    return this.ou(builder);
  };
  protoOf(AbstractCollectionSerializer).rp = function (decoder) {
    return this.xu(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).wu = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.vu(decoder, index, builder, checkIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.vu.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.iw_1 = new PrimitiveArrayDescriptor(primitiveSerializer.qp());
  }
  protoOf(PrimitiveArraySerializer).qp = function () {
    return this.iw_1;
  };
  protoOf(PrimitiveArraySerializer).jw = function (_this__u8e3s4) {
    return _this__u8e3s4.kw();
  };
  protoOf(PrimitiveArraySerializer).mu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.jw(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).lw = function (_this__u8e3s4) {
    return _this__u8e3s4.mw();
  };
  protoOf(PrimitiveArraySerializer).ou = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.lw(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).nw = function (_this__u8e3s4, index, element) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).su = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.nw(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE(), index, element);
  };
  protoOf(PrimitiveArraySerializer).ku = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return this.ow();
    return this.pw(initialCapacityHint);
  };
  protoOf(PrimitiveArraySerializer).rp = function (decoder) {
    return this.xu(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).sw = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.kw() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.rw(requiredCapacity);
      tmp = Unit$instance;
    } else {
      tmp = $super.rw.call(this, requiredCapacity);
    }
    return tmp;
  };
  var ElementMarker$Companion$instance;
  function ElementMarker$Companion$getInstance() {
    ElementMarker$static_init();
    return ElementMarker$Companion$instance;
  }
  var ElementMarker$static_init_state;
  function ElementMarker$static_init() {
    var state = ElementMarker$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ElementMarker);
    }
    ElementMarker$static_init_state = 0;
    try {
      if (ElementMarker$Companion$instance == null)
        new ElementMarker$Companion();
    } catch ($p) {
      var reason = $p;
      ElementMarker$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ElementMarker$Companion() {
    ElementMarker$Companion$instance = this;
    this.tw_1 = longArray(0);
  }
  function ElementMarker$prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = longArray(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = shiftLeft(new Long(-1, -1), elementsCount);
    }
    return highMarks;
  }
  function ElementMarker$markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.xw_1[slot] = bitwiseOr($this.xw_1[slot], shiftLeft(new Long(1, 0), offsetInSlot));
  }
  function ElementMarker$nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.xw_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.xw_1[slot];
        while (!equalsLong(slotMarks, new Long(-1, -1))) {
          var indexInSlot = countTrailingZeroBits(invert(slotMarks));
          slotMarks = bitwiseOr(slotMarks, shiftLeft(new Long(1, 0), indexInSlot));
          var index = slotOffset + indexInSlot | 0;
          if ($this.vw_1($this.uw_1, index)) {
            $this.xw_1[slot] = slotMarks;
            return index;
          }
        }
        $this.xw_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    ElementMarker$Companion$getInstance();
    ElementMarker$static_init();
    this.uw_1 = descriptor;
    this.vw_1 = readIfAbsent;
    var elementsCount = this.uw_1.yq();
    if (elementsCount <= 64) {
      var tmp;
      if (elementsCount === 64) {
        tmp = new Long(0, 0);
      } else {
        tmp = shiftLeft(new Long(-1, -1), elementsCount);
      }
      this.ww_1 = tmp;
      this.xw_1 = ElementMarker$Companion$getInstance().tw_1;
    } else {
      this.ww_1 = new Long(0, 0);
      this.xw_1 = ElementMarker$prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).yw = function (index) {
    if (index < 64) {
      this.ww_1 = bitwiseOr(this.ww_1, shiftLeft(new Long(1, 0), index));
    } else {
      ElementMarker$markHigh(this, index);
    }
  };
  protoOf(ElementMarker).zw = function () {
    var elementsCount = this.uw_1.yq();
    while (!equalsLong(this.ww_1, new Long(-1, -1))) {
      var index = countTrailingZeroBits(invert(this.ww_1));
      this.ww_1 = bitwiseOr(this.ww_1, shiftLeft(new Long(1, 0), index));
      if (this.vw_1(this.uw_1, index)) {
        return index;
      }
    }
    if (elementsCount > 64) {
      return ElementMarker$nextUnmarkedHighIndex(this);
    }
    return -1;
  };
  function createSimpleEnumSerializer(serialName, values) {
    return new EnumSerializer(serialName, values);
  }
  function EnumSerializer$createUnmarkedDescriptor($this, serialName) {
    var d = new EnumDescriptor(serialName, $this.ax_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.ax_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      d.px(element.z_1);
    }
    return d;
  }
  function EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.bx_1;
      return tmp0_elvis_lhs == null ? EnumSerializer$createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z() {
    return constructCallableReference(function (p0) {
      return p0.qp();
    }, 1, 0, 3);
  }
  function EnumSerializer(serialName, values) {
    this.ax_1 = values;
    this.bx_1 = null;
    this.cx_1 = lazy_0(EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).qp = function () {
    var tmp0 = this.cx_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z(), null);
    return tmp0.n1();
  };
  protoOf(EnumSerializer).rp = function (decoder) {
    var index = decoder.ls(this.qp());
    if (!(0 <= index ? index <= (this.ax_1.length - 1 | 0) : false)) {
      throw SerializationException$SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.qp().vq() + ' enum values, ' + ('values size is ' + this.ax_1.length));
    }
    return this.ax_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.qp().vq() + '>';
  };
  function EnumDescriptor$_get_elementDescriptors__n9a689($this) {
    var tmp0 = $this.dy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua(), null);
    return tmp0.n1();
  }
  function EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.ar(tmp_2), StructureKind$OBJECT$getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua() {
    return constructCallableReference(function (p0) {
      return EnumDescriptor$_get_elementDescriptors__n9a689(p0);
    }, 1, 0, 4);
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.cy_1 = SerialKind$ENUM$getInstance();
    this.dy_1 = lazy_0(EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).wq = function () {
    return this.cy_1;
  };
  protoOf(EnumDescriptor).dr = function (index) {
    return getChecked(EnumDescriptor$_get_elementDescriptors__n9a689(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!isInterface(other, SerialDescriptor))
      return false;
    if (!(other.wq() === SerialKind$ENUM$getInstance()))
      return false;
    if (!(this.vq() === other.vq()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.vq() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.vq());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = get_elementNames(this).t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      // Inline function 'kotlin.hashCode' call
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      accumulator = imul(31, hash) + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var elementsHashCode = accumulator;
    result = imul(31, result) + elementsHashCode | 0;
    return result;
  };
  function InlinePrimitiveDescriptor(name, primitiveSerializer) {
    return new InlineClassDescriptor(name, new InlinePrimitiveDescriptor$1(primitiveSerializer));
  }
  function InlineClassDescriptor(name, generatedSerializer) {
    PluginGeneratedSerialDescriptor.call(this, name, generatedSerializer, 1);
    this.sy_1 = true;
  }
  protoOf(InlineClassDescriptor).xq = function () {
    return this.sy_1;
  };
  protoOf(InlineClassDescriptor).hashCode = function () {
    return imul(protoOf(PluginGeneratedSerialDescriptor).hashCode.call(this), 31);
  };
  protoOf(InlineClassDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof InlineClassDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.vq() === other.vq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(other.sy_1 && contentEquals(this.ey(), other.ey()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.yq() === other.yq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.yq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.dr(index).vq() === other.dr(index).vq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.dr(index).wq(), other.dr(index).wq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function InlinePrimitiveDescriptor$1($primitiveSerializer) {
    this.ty_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).uy = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.ty_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).qp = function () {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).rp = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  function missingFieldExceptionWithNewMessage(exception, message) {
    return exception.iq(message);
  }
  var NothingSerialDescriptor$instance;
  function NothingSerialDescriptor$getInstance() {
    if (NothingSerialDescriptor$instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor$instance;
  }
  function NothingSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Descriptor for type `kotlin.Nothing` does not have elements');
  }
  function NothingSerialDescriptor() {
    NothingSerialDescriptor$instance = this;
    this.wy_1 = StructureKind$OBJECT$getInstance();
    this.xy_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).wq = function () {
    return this.wy_1;
  };
  protoOf(NothingSerialDescriptor).vq = function () {
    return this.xy_1;
  };
  protoOf(NothingSerialDescriptor).yq = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).ar = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).br = function (name) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).er = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).dr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).cr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.xy_1) + imul(31, this.wy_1.hashCode()) | 0;
  };
  function NullableSerializer(serializer) {
    this.yy_1 = serializer;
    this.zy_1 = new SerialDescriptorForNullable(this.yy_1.qp());
  }
  protoOf(NullableSerializer).qp = function () {
    return this.zy_1;
  };
  protoOf(NullableSerializer).rp = function (decoder) {
    return decoder.as() ? decoder.os(this.yy_1) : decoder.bs();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.yy_1, other.yy_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.yy_1);
  };
  function SerialDescriptorForNullable(original) {
    this.pq_1 = original;
    this.qq_1 = this.pq_1.vq() + '?';
    this.rq_1 = cachedSerialNames(this.pq_1);
  }
  protoOf(SerialDescriptorForNullable).vq = function () {
    return this.qq_1;
  };
  protoOf(SerialDescriptorForNullable).yr = function () {
    return this.rq_1;
  };
  protoOf(SerialDescriptorForNullable).oq = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.pq_1, other.pq_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.pq_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.pq_1), 31);
  };
  protoOf(SerialDescriptorForNullable).wq = function () {
    return this.pq_1.wq();
  };
  protoOf(SerialDescriptorForNullable).xq = function () {
    return this.pq_1.xq();
  };
  protoOf(SerialDescriptorForNullable).yq = function () {
    return this.pq_1.yq();
  };
  protoOf(SerialDescriptorForNullable).zq = function () {
    return this.pq_1.zq();
  };
  protoOf(SerialDescriptorForNullable).ar = function (index) {
    return this.pq_1.ar(index);
  };
  protoOf(SerialDescriptorForNullable).br = function (name) {
    return this.pq_1.br(name);
  };
  protoOf(SerialDescriptorForNullable).cr = function (index) {
    return this.pq_1.cr(index);
  };
  protoOf(SerialDescriptorForNullable).dr = function (index) {
    return this.pq_1.dr(index);
  };
  protoOf(SerialDescriptorForNullable).er = function (index) {
    return this.pq_1.er(index);
  };
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.wp_1 = this$0.bz_1;
      return Unit$instance;
    };
  }
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = StructureKind$OBJECT$getInstance();
      return buildSerialDescriptor($serialName, tmp, [], ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957() {
    return constructCallableReference(function (p0) {
      return p0.qp();
    }, 1, 0, 5);
  }
  function ObjectSerializer(serialName, objectInstance) {
    this.az_1 = objectInstance;
    this.bz_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.cz_1 = lazy(tmp, ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).qp = function () {
    var tmp0 = this.cz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957(), null);
    return tmp0.n1();
  };
  protoOf(ObjectSerializer).rp = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.qp();
    var composite = decoder.ps(descriptor);
    var tmp$ret$1;
    $l$block_0: {
      if (composite.ft()) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      }
      var index = composite.gt(this.qp());
      if (index === -1) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      } else
        throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$1;
    composite.qs(descriptor);
    return this.az_1;
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function kclass(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var t = _this__u8e3s4.j();
    var tmp;
    if (!(t == null) && isInterface(t, KClass)) {
      tmp = t;
    } else {
      if (!(t == null) && isInterface(t, KTypeParameter)) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Captured type parameter ' + toString(t) + ' from generic non-reified function. ' + ('Such functionality cannot be supported because ' + toString(t) + ' is erased, either specify serializer explicitly or make ') + ('calling function inline with reified ' + toString(t) + '.'));
      } else {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Only KClass supported as classifier, got ' + toString_0(t));
      }
    }
    var tmp_0 = tmp;
    return isInterface(tmp_0, KClass) ? tmp_0 : THROW_CCE();
  }
  function typeOrThrow(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0 = _this__u8e3s4.dk_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Star projections in type arguments are not allowed, but had ' + toString_0(_this__u8e3s4.dk_1);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  }
  function compactArray(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    // Inline function 'kotlin.takeUnless' call
    var tmp;
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    if (!(_this__u8e3s4 == null || _this__u8e3s4.r())) {
      tmp = _this__u8e3s4;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      tmp_0 = copyToArray(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
  }
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.yr();
    var result = HashSet$HashSet_init_$Create$_1(_this__u8e3s4.yq());
    var inductionVariable = 0;
    var last = _this__u8e3s4.yq();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.ar(i);
        result.c1(element);
      }
       while (inductionVariable < last);
    return result;
  }
  function notRegisteredMessage(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0_elvis_lhs = _this__u8e3s4.o();
    return notRegisteredMessage_0(tmp0_elvis_lhs == null ? '<local class name not available>' : tmp0_elvis_lhs);
  }
  function notRegisteredMessage_0(className) {
    _init_properties_Platform_common_kt__3qzecs();
    return "Serializer for class '" + className + "' is not found.\n" + "Please ensure that class is marked as '@Serializable' and that the serialization compiler plugin is applied.\n";
  }
  var properties_initialized_Platform_common_kt_i7q4ty;
  function _init_properties_Platform_common_kt__3qzecs() {
    var state = properties_initialized_Platform_common_kt_i7q4ty;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Platform_common_kt_i7q4ty = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_DESCRIPTOR_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_Platform_common_kt_i7q4ty = 2;
      staticInitializationFailure(reason);
    }
  }
  function throwMissingFieldException(seen, goldenMask, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var missingFieldsBits = goldenMask & ~seen;
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!((missingFieldsBits & 1) === 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = descriptor.ar(i);
          missingFields.c1(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.vq());
  }
  function throwArrayMissingFieldException(seenArray, goldenMaskArray, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var inductionVariable = 0;
    var last = goldenMaskArray.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var maskSlot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var missingFieldsBits = goldenMaskArray[maskSlot] & ~seenArray[maskSlot];
        if (!(missingFieldsBits === 0)) {
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < 32)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (!((missingFieldsBits & 1) === 0)) {
                // Inline function 'kotlin.collections.plusAssign' call
                var element = descriptor.ar(imul(maskSlot, 32) + i | 0);
                missingFields.c1(element);
              }
              missingFieldsBits = missingFieldsBits >>> 1 | 0;
            }
             while (inductionVariable_0 < 32);
        }
      }
       while (inductionVariable <= last);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.vq());
  }
  function PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej($this) {
    var tmp0 = $this.mx_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe($this) {
    var tmp0 = $this.ox_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$buildIndices($this) {
    var indices = HashMap$HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.hx_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.hx_1[i];
        indices.z2(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.ex_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.uy();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(p0);
    }, 1, 0, 6);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.ex_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.vy();
      var tmp;
      if (tmp1_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList$ArrayList_init_$Create$(tmp1_safe_receiver.length);
        var inductionVariable = 0;
        var last = tmp1_safe_receiver.length;
        while (inductionVariable < last) {
          var item = tmp1_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$2 = item.qp();
          destination.c1(tmp$ret$2);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn() {
    return constructCallableReference(function (p0) {
      return p0.ey();
    }, 1, 0, 7);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.ey());
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(p0);
    }, 1, 0, 8);
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.dx_1 = serialName;
    this.ex_1 = generatedSerializer;
    this.fx_1 = elementsCount;
    this.gx_1 = -1;
    var tmp = 0;
    var tmp_0 = this.fx_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = '[UNINITIALIZED]';
      tmp = tmp + 1 | 0;
    }
    this.hx_1 = tmp_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.fx_1;
    this.ix_1 = Array(size);
    this.jx_1 = null;
    this.kx_1 = booleanArray(this.fx_1);
    this.lx_1 = emptyMap();
    var tmp_2 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.mx_1 = lazy(tmp_2, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.nx_1 = lazy(tmp_3, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_4 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.ox_1 = lazy(tmp_4, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).vq = function () {
    return this.dx_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).yq = function () {
    return this.fx_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).wq = function () {
    return StructureKind$CLASS$getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).zq = function () {
    var tmp0_elvis_lhs = this.jx_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).yr = function () {
    return this.lx_1.t2();
  };
  protoOf(PluginGeneratedSerialDescriptor).ey = function () {
    var tmp0 = this.nx_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn(), null);
    return tmp0.n1();
  };
  protoOf(PluginGeneratedSerialDescriptor).fy = function (name, isOptional) {
    this.gx_1 = this.gx_1 + 1 | 0;
    this.hx_1[this.gx_1] = name;
    this.kx_1[this.gx_1] = isOptional;
    this.ix_1[this.gx_1] = null;
    if (this.gx_1 === (this.fx_1 - 1 | 0)) {
      this.lx_1 = PluginGeneratedSerialDescriptor$buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).px = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.fy(name, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.fy.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).dr = function (index) {
    return getChecked(PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(this), index).qp();
  };
  protoOf(PluginGeneratedSerialDescriptor).er = function (index) {
    return getChecked_0(this.kx_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).cr = function (index) {
    var tmp0_elvis_lhs = getChecked(this.ix_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).ar = function (index) {
    return getChecked(this.hx_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).br = function (name) {
    var tmp0_elvis_lhs = this.lx_1.s2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof PluginGeneratedSerialDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.vq() === other.vq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.ey(), other.ey())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.yq() === other.yq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.yq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.dr(index).vq() === other.dr(index).vq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.dr(index).wq(), other.dr(index).wq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
    return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(this);
  };
  protoOf(PluginGeneratedSerialDescriptor).toString = function () {
    return toStringImpl(this);
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.vq());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = elementDescriptors.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = element.vq();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var _iterator__ex2g4s_0 = elementDescriptors.t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = element_0.wq();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    }
    var kindHash = accumulator_0;
    result = imul(31, result) + namesHash | 0;
    result = imul(31, result) + kindHash | 0;
    return result;
  }
  function toStringImpl(_this__u8e3s4) {
    var tmp = until(0, _this__u8e3s4.yq());
    var tmp_0 = _this__u8e3s4.vq() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
  }
  function toStringImpl$lambda($this_toStringImpl) {
    return function (i) {
      return $this_toStringImpl.ar(i) + ': ' + $this_toStringImpl.dr(i).vq();
    };
  }
  function get_EMPTY_SERIALIZER_ARRAY() {
    _init_properties_PluginHelperInterfaces_kt__xgvzfp();
    return EMPTY_SERIALIZER_ARRAY;
  }
  var EMPTY_SERIALIZER_ARRAY;
  function GeneratedSerializer() {
  }
  function SerializerFactory() {
  }
  var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
  function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
    var state = properties_initialized_PluginHelperInterfaces_kt_ap8in1;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_SERIALIZER_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 2;
      staticInitializationFailure(reason);
    }
  }
  var CharArraySerializer$instance;
  function CharArraySerializer$getInstance() {
    if (CharArraySerializer$instance == null)
      new CharArraySerializer_0();
    return CharArraySerializer$instance;
  }
  function CharArraySerializer_0() {
    CharArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_9(Char$Companion$getInstance()));
  }
  protoOf(CharArraySerializer_0).gz = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.gz(isCharArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).hz = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return CharArrayBuilder$CharArrayBuilder_init_$Create$(_this__u8e3s4);
    return new CharArrayBuilder(copyOf(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(CharArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.hz(isCharArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(CharArraySerializer_0).pw = function (size) {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_0(size);
  };
  protoOf(CharArraySerializer_0).ow = function () {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_1();
  };
  protoOf(CharArraySerializer_0).iz = function (decoder, index, builder, checkIndex) {
    builder.lz(decoder.ys(this.iw_1, index));
  };
  protoOf(CharArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.iz(decoder, index, tmp instanceof CharArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.iz(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var DoubleArraySerializer$instance;
  function DoubleArraySerializer$getInstance() {
    if (DoubleArraySerializer$instance == null)
      new DoubleArraySerializer_0();
    return DoubleArraySerializer$instance;
  }
  function DoubleArraySerializer_0() {
    DoubleArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_10(DoubleCompanionObject$instance));
  }
  protoOf(DoubleArraySerializer_0).oz = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.oz(isDoubleArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).pz = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(_this__u8e3s4);
    return new DoubleArrayBuilder(copyOf_0(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(DoubleArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.pz(isDoubleArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(DoubleArraySerializer_0).pw = function (size) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(size);
  };
  protoOf(DoubleArraySerializer_0).ow = function () {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1();
  };
  protoOf(DoubleArraySerializer_0).qz = function (decoder, index, builder, checkIndex) {
    builder.tz(decoder.xs(this.iw_1, index));
  };
  protoOf(DoubleArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.qz(decoder, index, tmp instanceof DoubleArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.qz(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var FloatArraySerializer$instance;
  function FloatArraySerializer$getInstance() {
    if (FloatArraySerializer$instance == null)
      new FloatArraySerializer_0();
    return FloatArraySerializer$instance;
  }
  function FloatArraySerializer_0() {
    FloatArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_11(FloatCompanionObject$instance));
  }
  protoOf(FloatArraySerializer_0).wz = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.wz(isFloatArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).xz = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return FloatArrayBuilder$FloatArrayBuilder_init_$Create$(_this__u8e3s4);
    return new FloatArrayBuilder(copyOf_1(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(FloatArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.xz(isFloatArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(FloatArraySerializer_0).pw = function (size) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(size);
  };
  protoOf(FloatArraySerializer_0).ow = function () {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1();
  };
  protoOf(FloatArraySerializer_0).yz = function (decoder, index, builder, checkIndex) {
    builder.b10(decoder.ws(this.iw_1, index));
  };
  protoOf(FloatArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.yz(decoder, index, tmp instanceof FloatArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.yz(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var LongArraySerializer$instance;
  function LongArraySerializer$getInstance() {
    if (LongArraySerializer$instance == null)
      new LongArraySerializer_0();
    return LongArraySerializer$instance;
  }
  function LongArraySerializer_0() {
    LongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_5(Long$Companion$getInstance()));
  }
  protoOf(LongArraySerializer_0).e10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e10(isLongArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).f10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return LongArrayBuilder$LongArrayBuilder_init_$Create$(_this__u8e3s4);
    return new LongArrayBuilder(copyOf_2(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(LongArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.f10(isLongArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LongArraySerializer_0).pw = function (size) {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(LongArraySerializer_0).ow = function () {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_1();
  };
  protoOf(LongArraySerializer_0).g10 = function (decoder, index, builder, checkIndex) {
    builder.j10(decoder.vs(this.iw_1, index));
  };
  protoOf(LongArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.g10(decoder, index, tmp instanceof LongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.g10(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var ULongArraySerializer$instance;
  function ULongArraySerializer$getInstance() {
    if (ULongArraySerializer$instance == null)
      new ULongArraySerializer_0();
    return ULongArraySerializer$instance;
  }
  function ULongArraySerializer_0() {
    ULongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_1(ULong$Companion$getInstance()));
  }
  protoOf(ULongArraySerializer_0).m10 = function (_this__u8e3s4) {
    return ULongArray$__get_size__impl__iuihob(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m10(tmp instanceof ULongArray ? tmp.fp_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).n10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === ULongArray$__get_size__impl__iuihob(_this__u8e3s4))
      return ULongArrayBuilder$ULongArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(_this__u8e3s4), expectedSize));
    return new ULongArrayBuilder(tmp$ret$0, ULongArray$__get_size__impl__iuihob(_this__u8e3s4));
  };
  protoOf(ULongArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.n10(tmp instanceof ULongArray ? tmp.fp_1 : THROW_CCE(), expectedSize);
  };
  protoOf(ULongArraySerializer_0).pw = function (size) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ULongArraySerializer_0).ow = function () {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1();
  };
  protoOf(ULongArraySerializer_0).o10 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.at(this.iw_1, index).gs();
    var tmp$ret$0 = ULong$__init__impl__fjierw(this_0);
    builder.r10(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.o10(decoder, index, tmp instanceof ULongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.o10(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var IntArraySerializer$instance;
  function IntArraySerializer$getInstance() {
    if (IntArraySerializer$instance == null)
      new IntArraySerializer_0();
    return IntArraySerializer$instance;
  }
  function IntArraySerializer_0() {
    IntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_6(IntCompanionObject$instance));
  }
  protoOf(IntArraySerializer_0).u10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.u10(isIntArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).v10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return IntArrayBuilder$IntArrayBuilder_init_$Create$(_this__u8e3s4);
    return new IntArrayBuilder(copyOf_3(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(IntArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.v10(isIntArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(IntArraySerializer_0).pw = function (size) {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(IntArraySerializer_0).ow = function () {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_1();
  };
  protoOf(IntArraySerializer_0).w10 = function (decoder, index, builder, checkIndex) {
    builder.z10(decoder.us(this.iw_1, index));
  };
  protoOf(IntArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.w10(decoder, index, tmp instanceof IntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.w10(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var UIntArraySerializer$instance;
  function UIntArraySerializer$getInstance() {
    if (UIntArraySerializer$instance == null)
      new UIntArraySerializer_0();
    return UIntArraySerializer$instance;
  }
  function UIntArraySerializer_0() {
    UIntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_2(UInt$Companion$getInstance()));
  }
  protoOf(UIntArraySerializer_0).c11 = function (_this__u8e3s4) {
    return UIntArray$__get_size__impl__b1m232(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c11(tmp instanceof UIntArray ? tmp.vo_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).d11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UIntArray$__get_size__impl__b1m232(_this__u8e3s4))
      return UIntArrayBuilder$UIntArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(_this__u8e3s4), expectedSize));
    return new UIntArrayBuilder(tmp$ret$0, UIntArray$__get_size__impl__b1m232(_this__u8e3s4));
  };
  protoOf(UIntArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d11(tmp instanceof UIntArray ? tmp.vo_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UIntArraySerializer_0).pw = function (size) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UIntArraySerializer_0).ow = function () {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1();
  };
  protoOf(UIntArraySerializer_0).e11 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.at(this.iw_1, index).fs();
    var tmp$ret$0 = UInt$__init__impl__unqkj9(this_0);
    builder.h11(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.e11(decoder, index, tmp instanceof UIntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.e11(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var ShortArraySerializer$instance;
  function ShortArraySerializer$getInstance() {
    if (ShortArraySerializer$instance == null)
      new ShortArraySerializer_0();
    return ShortArraySerializer$instance;
  }
  function ShortArraySerializer_0() {
    ShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_8(ShortCompanionObject$instance));
  }
  protoOf(ShortArraySerializer_0).k11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.k11(isShortArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).l11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ShortArrayBuilder$ShortArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ShortArrayBuilder(copyOf_4(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ShortArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.l11(isShortArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ShortArraySerializer_0).pw = function (size) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ShortArraySerializer_0).ow = function () {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1();
  };
  protoOf(ShortArraySerializer_0).m11 = function (decoder, index, builder, checkIndex) {
    builder.p11(decoder.ts(this.iw_1, index));
  };
  protoOf(ShortArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.m11(decoder, index, tmp instanceof ShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.m11(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var UShortArraySerializer$instance;
  function UShortArraySerializer$getInstance() {
    if (UShortArraySerializer$instance == null)
      new UShortArraySerializer_0();
    return UShortArraySerializer$instance;
  }
  function UShortArraySerializer_0() {
    UShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_4(UShort$Companion$getInstance()));
  }
  protoOf(UShortArraySerializer_0).s11 = function (_this__u8e3s4) {
    return UShortArray$__get_size__impl__gijssl(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.s11(tmp instanceof UShortArray ? tmp.pp_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).t11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UShortArray$__get_size__impl__gijssl(_this__u8e3s4))
      return UShortArrayBuilder$UShortArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(_this__u8e3s4), expectedSize));
    return new UShortArrayBuilder(tmp$ret$0, UShortArray$__get_size__impl__gijssl(_this__u8e3s4));
  };
  protoOf(UShortArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t11(tmp instanceof UShortArray ? tmp.pp_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UShortArraySerializer_0).pw = function (size) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UShortArraySerializer_0).ow = function () {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1();
  };
  protoOf(UShortArraySerializer_0).u11 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.at(this.iw_1, index).es();
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(this_0);
    builder.x11(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.u11(decoder, index, tmp instanceof UShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.u11(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var ByteArraySerializer$instance;
  function ByteArraySerializer$getInstance() {
    if (ByteArraySerializer$instance == null)
      new ByteArraySerializer_0();
    return ByteArraySerializer$instance;
  }
  function ByteArraySerializer_0() {
    ByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_7(ByteCompanionObject$instance));
  }
  protoOf(ByteArraySerializer_0).a12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.a12(isByteArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).b12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ByteArrayBuilder$ByteArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ByteArrayBuilder(copyOf_5(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ByteArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.b12(isByteArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ByteArraySerializer_0).pw = function (size) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ByteArraySerializer_0).ow = function () {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1();
  };
  protoOf(ByteArraySerializer_0).c12 = function (decoder, index, builder, checkIndex) {
    builder.f12(decoder.ss(this.iw_1, index));
  };
  protoOf(ByteArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.c12(decoder, index, tmp instanceof ByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.c12(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var UByteArraySerializer$instance;
  function UByteArraySerializer$getInstance() {
    if (UByteArraySerializer$instance == null)
      new UByteArraySerializer_0();
    return UByteArraySerializer$instance;
  }
  function UByteArraySerializer_0() {
    UByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_3(UByte$Companion$getInstance()));
  }
  protoOf(UByteArraySerializer_0).i12 = function (_this__u8e3s4) {
    return UByteArray$__get_size__impl__g71o8f(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.i12(tmp instanceof UByteArray ? tmp.lo_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).j12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UByteArray$__get_size__impl__g71o8f(_this__u8e3s4))
      return UByteArrayBuilder$UByteArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(_this__u8e3s4), expectedSize));
    return new UByteArrayBuilder(tmp$ret$0, UByteArray$__get_size__impl__g71o8f(_this__u8e3s4));
  };
  protoOf(UByteArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.j12(tmp instanceof UByteArray ? tmp.lo_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UByteArraySerializer_0).pw = function (size) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UByteArraySerializer_0).ow = function () {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1();
  };
  protoOf(UByteArraySerializer_0).k12 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.at(this.iw_1, index).ds();
    var tmp$ret$0 = UByte$__init__impl__jlrdug(this_0);
    builder.n12(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.k12(decoder, index, tmp instanceof UByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.k12(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  var BooleanArraySerializer$instance;
  function BooleanArraySerializer$getInstance() {
    if (BooleanArraySerializer$instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer$instance;
  }
  function BooleanArraySerializer_0() {
    BooleanArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_12(BooleanCompanionObject$instance));
  }
  protoOf(BooleanArraySerializer_0).q12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).ju = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.q12(isBooleanArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).r12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(_this__u8e3s4);
    return new BooleanArrayBuilder(copyOf_6(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(BooleanArraySerializer_0).qu = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.r12(isBooleanArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(BooleanArraySerializer_0).pw = function (size) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(size);
  };
  protoOf(BooleanArraySerializer_0).ow = function () {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1();
  };
  protoOf(BooleanArraySerializer_0).s12 = function (decoder, index, builder, checkIndex) {
    builder.v12(decoder.rs(this.iw_1, index));
  };
  protoOf(BooleanArraySerializer_0).vu = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.s12(decoder, index, tmp instanceof BooleanArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).qw = function (decoder, index, builder, checkIndex) {
    return this.s12(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  function CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, $this) {
    CharArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$(bufferWithData) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    CharArrayBuilder.call($this, charArray(initialCapacity), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_0(initialCapacity) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_1($this) {
    CharArrayBuilder.call($this, charArray(10), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_1() {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_1(objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.jz_1 = bufferWithData;
    this.kz_1 = initialPosition;
  }
  protoOf(CharArrayBuilder).kw = function () {
    return this.kz_1;
  };
  protoOf(CharArrayBuilder).rw = function (requiredCapacity) {
    if (this.jz_1.length < requiredCapacity)
      this.jz_1 = copyOf(this.jz_1, coerceAtLeast(requiredCapacity, imul(this.jz_1.length, 2)));
  };
  protoOf(CharArrayBuilder).lz = function (c) {
    this.sw();
    var tmp = this.jz_1;
    var _unary__edvuaz = this.kz_1;
    this.kz_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(CharArrayBuilder).mw = function () {
    return copyOf(this.jz_1, this.kz_1);
  };
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, $this) {
    DoubleArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(bufferWithData) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    DoubleArrayBuilder.call($this, new Float64Array(initialCapacity), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(initialCapacity) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1($this) {
    DoubleArrayBuilder.call($this, new Float64Array(10), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1() {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1(objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.rz_1 = bufferWithData;
    this.sz_1 = initialPosition;
  }
  protoOf(DoubleArrayBuilder).kw = function () {
    return this.sz_1;
  };
  protoOf(DoubleArrayBuilder).rw = function (requiredCapacity) {
    if (this.rz_1.length < requiredCapacity)
      this.rz_1 = copyOf_0(this.rz_1, coerceAtLeast(requiredCapacity, imul(this.rz_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).tz = function (c) {
    this.sw();
    var tmp = this.rz_1;
    var _unary__edvuaz = this.sz_1;
    this.sz_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(DoubleArrayBuilder).mw = function () {
    return copyOf_0(this.rz_1, this.sz_1);
  };
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, $this) {
    FloatArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$(bufferWithData) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    FloatArrayBuilder.call($this, new Float32Array(initialCapacity), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(initialCapacity) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1($this) {
    FloatArrayBuilder.call($this, new Float32Array(10), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1() {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1(objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.zz_1 = bufferWithData;
    this.a10_1 = initialPosition;
  }
  protoOf(FloatArrayBuilder).kw = function () {
    return this.a10_1;
  };
  protoOf(FloatArrayBuilder).rw = function (requiredCapacity) {
    if (this.zz_1.length < requiredCapacity)
      this.zz_1 = copyOf_1(this.zz_1, coerceAtLeast(requiredCapacity, imul(this.zz_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).b10 = function (c) {
    this.sw();
    var tmp = this.zz_1;
    var _unary__edvuaz = this.a10_1;
    this.a10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(FloatArrayBuilder).mw = function () {
    return copyOf_1(this.zz_1, this.a10_1);
  };
  function LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, $this) {
    LongArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$(bufferWithData) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    LongArrayBuilder.call($this, longArray(initialCapacity), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_0(initialCapacity) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_1($this) {
    LongArrayBuilder.call($this, longArray(10), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_1() {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_1(objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.h10_1 = bufferWithData;
    this.i10_1 = initialPosition;
  }
  protoOf(LongArrayBuilder).kw = function () {
    return this.i10_1;
  };
  protoOf(LongArrayBuilder).rw = function (requiredCapacity) {
    if (this.h10_1.length < requiredCapacity)
      this.h10_1 = copyOf_2(this.h10_1, coerceAtLeast(requiredCapacity, imul(this.h10_1.length, 2)));
  };
  protoOf(LongArrayBuilder).j10 = function (c) {
    this.sw();
    var tmp = this.h10_1;
    var _unary__edvuaz = this.i10_1;
    this.i10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(LongArrayBuilder).mw = function () {
    return copyOf_2(this.h10_1, this.i10_1);
  };
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, $this) {
    ULongArrayBuilder.call($this, bufferWithData, ULongArray$__get_size__impl__iuihob(bufferWithData));
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$(bufferWithData) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(initialCapacity), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(initialCapacity) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1($this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(10), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1() {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1(objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.p10_1 = bufferWithData;
    this.q10_1 = initialPosition;
  }
  protoOf(ULongArrayBuilder).kw = function () {
    return this.q10_1;
  };
  protoOf(ULongArrayBuilder).rw = function (requiredCapacity) {
    if (ULongArray$__get_size__impl__iuihob(this.p10_1) < requiredCapacity) {
      var tmp0 = this.p10_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(ULongArray$__get_size__impl__iuihob(this.p10_1), 2));
      this.p10_1 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).r10 = function (c) {
    this.sw();
    var tmp = this.p10_1;
    var _unary__edvuaz = this.q10_1;
    this.q10_1 = _unary__edvuaz + 1 | 0;
    ULongArray$set_impl_iwotcp(tmp, _unary__edvuaz, c);
  };
  protoOf(ULongArrayBuilder).w12 = function () {
    var tmp0 = this.p10_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.q10_1;
    return ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
  };
  protoOf(ULongArrayBuilder).mw = function () {
    return new ULongArray(this.w12());
  };
  function IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, $this) {
    IntArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$(bufferWithData) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    IntArrayBuilder.call($this, new Int32Array(initialCapacity), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_0(initialCapacity) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_1($this) {
    IntArrayBuilder.call($this, new Int32Array(10), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_1() {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_1(objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.x10_1 = bufferWithData;
    this.y10_1 = initialPosition;
  }
  protoOf(IntArrayBuilder).kw = function () {
    return this.y10_1;
  };
  protoOf(IntArrayBuilder).rw = function (requiredCapacity) {
    if (this.x10_1.length < requiredCapacity)
      this.x10_1 = copyOf_3(this.x10_1, coerceAtLeast(requiredCapacity, imul(this.x10_1.length, 2)));
  };
  protoOf(IntArrayBuilder).z10 = function (c) {
    this.sw();
    var tmp = this.x10_1;
    var _unary__edvuaz = this.y10_1;
    this.y10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(IntArrayBuilder).mw = function () {
    return copyOf_3(this.x10_1, this.y10_1);
  };
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, $this) {
    UIntArrayBuilder.call($this, bufferWithData, UIntArray$__get_size__impl__b1m232(bufferWithData));
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$(bufferWithData) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(initialCapacity), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(initialCapacity) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1($this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(10), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1() {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1(objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.f11_1 = bufferWithData;
    this.g11_1 = initialPosition;
  }
  protoOf(UIntArrayBuilder).kw = function () {
    return this.g11_1;
  };
  protoOf(UIntArrayBuilder).rw = function (requiredCapacity) {
    if (UIntArray$__get_size__impl__b1m232(this.f11_1) < requiredCapacity) {
      var tmp0 = this.f11_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UIntArray$__get_size__impl__b1m232(this.f11_1), 2));
      this.f11_1 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).h11 = function (c) {
    this.sw();
    var tmp = this.f11_1;
    var _unary__edvuaz = this.g11_1;
    this.g11_1 = _unary__edvuaz + 1 | 0;
    UIntArray$set_impl_3sgnlc(tmp, _unary__edvuaz, c);
  };
  protoOf(UIntArrayBuilder).x12 = function () {
    var tmp0 = this.f11_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.g11_1;
    return UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
  };
  protoOf(UIntArrayBuilder).mw = function () {
    return new UIntArray(this.x12());
  };
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    ShortArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$(bufferWithData) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ShortArrayBuilder.call($this, new Int16Array(initialCapacity), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1($this) {
    ShortArrayBuilder.call($this, new Int16Array(10), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1() {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.n11_1 = bufferWithData;
    this.o11_1 = initialPosition;
  }
  protoOf(ShortArrayBuilder).kw = function () {
    return this.o11_1;
  };
  protoOf(ShortArrayBuilder).rw = function (requiredCapacity) {
    if (this.n11_1.length < requiredCapacity)
      this.n11_1 = copyOf_4(this.n11_1, coerceAtLeast(requiredCapacity, imul(this.n11_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).p11 = function (c) {
    this.sw();
    var tmp = this.n11_1;
    var _unary__edvuaz = this.o11_1;
    this.o11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ShortArrayBuilder).mw = function () {
    return copyOf_4(this.n11_1, this.o11_1);
  };
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    UShortArrayBuilder.call($this, bufferWithData, UShortArray$__get_size__impl__gijssl(bufferWithData));
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$(bufferWithData) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(initialCapacity), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1($this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(10), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1() {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.v11_1 = bufferWithData;
    this.w11_1 = initialPosition;
  }
  protoOf(UShortArrayBuilder).kw = function () {
    return this.w11_1;
  };
  protoOf(UShortArrayBuilder).rw = function (requiredCapacity) {
    if (UShortArray$__get_size__impl__gijssl(this.v11_1) < requiredCapacity) {
      var tmp0 = this.v11_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UShortArray$__get_size__impl__gijssl(this.v11_1), 2));
      this.v11_1 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).x11 = function (c) {
    this.sw();
    var tmp = this.v11_1;
    var _unary__edvuaz = this.w11_1;
    this.w11_1 = _unary__edvuaz + 1 | 0;
    UShortArray$set_impl_qqk3fn(tmp, _unary__edvuaz, c);
  };
  protoOf(UShortArrayBuilder).y12 = function () {
    var tmp0 = this.v11_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.w11_1;
    return UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
  };
  protoOf(UShortArrayBuilder).mw = function () {
    return new UShortArray(this.y12());
  };
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    ByteArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$(bufferWithData) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ByteArrayBuilder.call($this, new Int8Array(initialCapacity), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1($this) {
    ByteArrayBuilder.call($this, new Int8Array(10), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1() {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.d12_1 = bufferWithData;
    this.e12_1 = initialPosition;
  }
  protoOf(ByteArrayBuilder).kw = function () {
    return this.e12_1;
  };
  protoOf(ByteArrayBuilder).rw = function (requiredCapacity) {
    if (this.d12_1.length < requiredCapacity)
      this.d12_1 = copyOf_5(this.d12_1, coerceAtLeast(requiredCapacity, imul(this.d12_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).f12 = function (c) {
    this.sw();
    var tmp = this.d12_1;
    var _unary__edvuaz = this.e12_1;
    this.e12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ByteArrayBuilder).mw = function () {
    return copyOf_5(this.d12_1, this.e12_1);
  };
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    UByteArrayBuilder.call($this, bufferWithData, UByteArray$__get_size__impl__g71o8f(bufferWithData));
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$(bufferWithData) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(initialCapacity), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1($this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(10), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1() {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.l12_1 = bufferWithData;
    this.m12_1 = initialPosition;
  }
  protoOf(UByteArrayBuilder).kw = function () {
    return this.m12_1;
  };
  protoOf(UByteArrayBuilder).rw = function (requiredCapacity) {
    if (UByteArray$__get_size__impl__g71o8f(this.l12_1) < requiredCapacity) {
      var tmp0 = this.l12_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UByteArray$__get_size__impl__g71o8f(this.l12_1), 2));
      this.l12_1 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).n12 = function (c) {
    this.sw();
    var tmp = this.l12_1;
    var _unary__edvuaz = this.m12_1;
    this.m12_1 = _unary__edvuaz + 1 | 0;
    UByteArray$set_impl_eufua5(tmp, _unary__edvuaz, c);
  };
  protoOf(UByteArrayBuilder).z12 = function () {
    var tmp0 = this.l12_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.m12_1;
    return UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
  };
  protoOf(UByteArrayBuilder).mw = function () {
    return new UByteArray(this.z12());
  };
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, $this) {
    BooleanArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(bufferWithData) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    BooleanArrayBuilder.call($this, booleanArray(initialCapacity), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(initialCapacity) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1($this) {
    BooleanArrayBuilder.call($this, booleanArray(10), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1() {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1(objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.t12_1 = bufferWithData;
    this.u12_1 = initialPosition;
  }
  protoOf(BooleanArrayBuilder).kw = function () {
    return this.u12_1;
  };
  protoOf(BooleanArrayBuilder).rw = function (requiredCapacity) {
    if (this.t12_1.length < requiredCapacity)
      this.t12_1 = copyOf_6(this.t12_1, coerceAtLeast(requiredCapacity, imul(this.t12_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).v12 = function (c) {
    this.sw();
    var tmp = this.t12_1;
    var _unary__edvuaz = this.u12_1;
    this.u12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(BooleanArrayBuilder).mw = function () {
    return copyOf_6(this.t12_1, this.u12_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  var StringSerializer$instance;
  function StringSerializer$getInstance() {
    if (StringSerializer$instance == null)
      new StringSerializer();
    return StringSerializer$instance;
  }
  function StringSerializer() {
    StringSerializer$instance = this;
    this.a13_1 = new PrimitiveSerialDescriptor_0('kotlin.String', PrimitiveKind$STRING$getInstance());
  }
  protoOf(StringSerializer).qp = function () {
    return this.a13_1;
  };
  protoOf(StringSerializer).rp = function (decoder) {
    return decoder.ks();
  };
  var IntSerializer$instance;
  function IntSerializer$getInstance() {
    if (IntSerializer$instance == null)
      new IntSerializer();
    return IntSerializer$instance;
  }
  function IntSerializer() {
    IntSerializer$instance = this;
    this.b13_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', PrimitiveKind$INT$getInstance());
  }
  protoOf(IntSerializer).qp = function () {
    return this.b13_1;
  };
  protoOf(IntSerializer).rp = function (decoder) {
    return decoder.fs();
  };
  var BooleanSerializer$instance;
  function BooleanSerializer$getInstance() {
    if (BooleanSerializer$instance == null)
      new BooleanSerializer();
    return BooleanSerializer$instance;
  }
  function BooleanSerializer() {
    BooleanSerializer$instance = this;
    this.c13_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', PrimitiveKind$BOOLEAN$getInstance());
  }
  protoOf(BooleanSerializer).qp = function () {
    return this.c13_1;
  };
  protoOf(BooleanSerializer).rp = function (decoder) {
    return decoder.cs();
  };
  var FloatSerializer$instance;
  function FloatSerializer$getInstance() {
    if (FloatSerializer$instance == null)
      new FloatSerializer();
    return FloatSerializer$instance;
  }
  function FloatSerializer() {
    FloatSerializer$instance = this;
    this.d13_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', PrimitiveKind$FLOAT$getInstance());
  }
  protoOf(FloatSerializer).qp = function () {
    return this.d13_1;
  };
  protoOf(FloatSerializer).rp = function (decoder) {
    return decoder.hs();
  };
  var LongSerializer$instance;
  function LongSerializer$getInstance() {
    if (LongSerializer$instance == null)
      new LongSerializer();
    return LongSerializer$instance;
  }
  function LongSerializer() {
    LongSerializer$instance = this;
    this.e13_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', PrimitiveKind$LONG$getInstance());
  }
  protoOf(LongSerializer).qp = function () {
    return this.e13_1;
  };
  protoOf(LongSerializer).rp = function (decoder) {
    return decoder.gs();
  };
  function builtinSerializerOrNull(_this__u8e3s4) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = get_BUILTIN_SERIALIZERS().s2(_this__u8e3s4);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : THROW_CCE();
  }
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkNameIsNotAPrimitive(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function PrimitiveSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Primitive descriptor ' + $this.f13_1 + ' does not have elements');
  }
  function PrimitiveSerialDescriptor_0(serialName, kind) {
    this.f13_1 = serialName;
    this.g13_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).vq = function () {
    return this.f13_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).wq = function () {
    return this.g13_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).yq = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).ar = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).br = function (name) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).er = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).dr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).cr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.f13_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.f13_1 === other.f13_1 && equals(this.g13_1, other.g13_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.f13_1) + imul(31, this.g13_1.hashCode()) | 0;
  };
  function checkNameIsNotAPrimitive(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var values = get_BUILTIN_SERIALIZERS().u2();
    var _iterator__ex2g4s = values.t();
    while (_iterator__ex2g4s.u()) {
      var primitive = _iterator__ex2g4s.v();
      var primitiveName = primitive.qp().vq();
      if (serialName === primitiveName) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(trimIndent('\n                The name of serial descriptor should uniquely identify associated serializer.\n                For serial name ' + serialName + ' there already exists ' + getKClassFromExpression(primitive).o() + '.\n                Please refer to SerialDescriptor documentation for additional information.\n            '));
      }
    }
  }
  var ByteSerializer$instance;
  function ByteSerializer$getInstance() {
    if (ByteSerializer$instance == null)
      new ByteSerializer();
    return ByteSerializer$instance;
  }
  function ByteSerializer() {
    ByteSerializer$instance = this;
    this.h13_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', PrimitiveKind$BYTE$getInstance());
  }
  protoOf(ByteSerializer).qp = function () {
    return this.h13_1;
  };
  protoOf(ByteSerializer).rp = function (decoder) {
    return decoder.ds();
  };
  var ShortSerializer$instance;
  function ShortSerializer$getInstance() {
    if (ShortSerializer$instance == null)
      new ShortSerializer();
    return ShortSerializer$instance;
  }
  function ShortSerializer() {
    ShortSerializer$instance = this;
    this.i13_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', PrimitiveKind$SHORT$getInstance());
  }
  protoOf(ShortSerializer).qp = function () {
    return this.i13_1;
  };
  protoOf(ShortSerializer).rp = function (decoder) {
    return decoder.es();
  };
  var CharSerializer$instance;
  function CharSerializer$getInstance() {
    if (CharSerializer$instance == null)
      new CharSerializer();
    return CharSerializer$instance;
  }
  function CharSerializer() {
    CharSerializer$instance = this;
    this.j13_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', PrimitiveKind$CHAR$getInstance());
  }
  protoOf(CharSerializer).qp = function () {
    return this.j13_1;
  };
  protoOf(CharSerializer).k13 = function (decoder) {
    return decoder.js();
  };
  protoOf(CharSerializer).rp = function (decoder) {
    return new Char(this.k13(decoder));
  };
  var DoubleSerializer$instance;
  function DoubleSerializer$getInstance() {
    if (DoubleSerializer$instance == null)
      new DoubleSerializer();
    return DoubleSerializer$instance;
  }
  function DoubleSerializer() {
    DoubleSerializer$instance = this;
    this.l13_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', PrimitiveKind$DOUBLE$getInstance());
  }
  protoOf(DoubleSerializer).qp = function () {
    return this.l13_1;
  };
  protoOf(DoubleSerializer).rp = function (decoder) {
    return decoder.is();
  };
  var UnitSerializer$instance;
  function UnitSerializer$getInstance() {
    if (UnitSerializer$instance == null)
      new UnitSerializer();
    return UnitSerializer$instance;
  }
  function UnitSerializer() {
    UnitSerializer$instance = this;
    this.m13_1 = new ObjectSerializer('kotlin.Unit', Unit$instance);
  }
  protoOf(UnitSerializer).qp = function () {
    return this.m13_1.qp();
  };
  protoOf(UnitSerializer).n13 = function (decoder) {
    this.m13_1.rp(decoder);
  };
  protoOf(UnitSerializer).rp = function (decoder) {
    this.n13(decoder);
    return Unit$instance;
  };
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    var state = properties_initialized_Primitives_kt_6dpii6;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Primitives_kt_6dpii6 = 0;
    try {
      BUILTIN_SERIALIZERS = initBuiltins();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Primitives_kt_6dpii6 = 2;
      staticInitializationFailure(reason);
    }
  }
  var NamedValueDecoder$static_init_state;
  function NamedValueDecoder$static_init() {
    var state = NamedValueDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NamedValueDecoder);
    }
    NamedValueDecoder$static_init_state = 0;
    try {
      TaggedDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      NamedValueDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function NamedValueDecoder() {
    NamedValueDecoder$static_init();
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).q13 = function (_this__u8e3s4, index) {
    return this.s13(this.r13(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).s13 = function (nestedName) {
    var tmp0_elvis_lhs = this.v13();
    return this.w13(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).r13 = function (descriptor, index) {
    return descriptor.ar(index);
  };
  protoOf(NamedValueDecoder).w13 = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  protoOf(NamedValueDecoder).x13 = function () {
    return this.t13_1.r() ? '$' : joinToString(this.t13_1, '.', '$.');
  };
  var TaggedDecoder$static_init_state;
  function TaggedDecoder$static_init() {
    var state = TaggedDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TaggedDecoder);
    }
    TaggedDecoder$static_init_state = 0;
  }
  function TaggedDecoder$tagBlock($this, tag, block) {
    $this.l14(tag);
    var r = block();
    if (!$this.u13_1) {
      $this.m14();
    }
    $this.u13_1 = false;
    return r;
  }
  function TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.ns($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      var tmp0 = this$0;
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var isNullabilitySupported = $deserializer.qp().oq();
      var tmp;
      if (isNullabilitySupported || tmp0.as()) {
        tmp = this$0.ns($deserializer, $previousValue);
      } else {
        tmp = tmp0.bs();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    TaggedDecoder$static_init();
    // Inline function 'kotlin.collections.arrayListOf' call
    this.t13_1 = ArrayList$ArrayList_init_$Create$_0();
    this.u13_1 = false;
  }
  protoOf(TaggedDecoder).et = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).y13 = function (tag) {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).z13 = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).a14 = function (tag) {
    var tmp = this.y13(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).b14 = function (tag) {
    var tmp = this.y13(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).c14 = function (tag) {
    var tmp = this.y13(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).d14 = function (tag) {
    var tmp = this.y13(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).e14 = function (tag) {
    var tmp = this.y13(tag);
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).f14 = function (tag) {
    var tmp = this.y13(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).g14 = function (tag) {
    var tmp = this.y13(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).h14 = function (tag) {
    var tmp = this.y13(tag);
    return tmp instanceof Char ? tmp.x1_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).i14 = function (tag) {
    var tmp = this.y13(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).j14 = function (tag, enumDescriptor) {
    var tmp = this.y13(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).k14 = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.l14(tag);
    return this;
  };
  protoOf(TaggedDecoder).ns = function (deserializer, previousValue) {
    return this.os(deserializer);
  };
  protoOf(TaggedDecoder).ms = function (descriptor) {
    return this.k14(this.m14(), descriptor);
  };
  protoOf(TaggedDecoder).as = function () {
    var tmp0_elvis_lhs = this.v13();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.z13(currentTag);
  };
  protoOf(TaggedDecoder).bs = function () {
    return null;
  };
  protoOf(TaggedDecoder).cs = function () {
    return this.a14(this.m14());
  };
  protoOf(TaggedDecoder).ds = function () {
    return this.b14(this.m14());
  };
  protoOf(TaggedDecoder).es = function () {
    return this.c14(this.m14());
  };
  protoOf(TaggedDecoder).fs = function () {
    return this.d14(this.m14());
  };
  protoOf(TaggedDecoder).gs = function () {
    return this.e14(this.m14());
  };
  protoOf(TaggedDecoder).hs = function () {
    return this.f14(this.m14());
  };
  protoOf(TaggedDecoder).is = function () {
    return this.g14(this.m14());
  };
  protoOf(TaggedDecoder).js = function () {
    return this.h14(this.m14());
  };
  protoOf(TaggedDecoder).ks = function () {
    return this.i14(this.m14());
  };
  protoOf(TaggedDecoder).ls = function (enumDescriptor) {
    return this.j14(this.m14(), enumDescriptor);
  };
  protoOf(TaggedDecoder).ps = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).qs = function (descriptor) {
  };
  protoOf(TaggedDecoder).rs = function (descriptor, index) {
    return this.a14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).ss = function (descriptor, index) {
    return this.b14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).ts = function (descriptor, index) {
    return this.c14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).us = function (descriptor, index) {
    return this.d14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).vs = function (descriptor, index) {
    return this.e14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).ws = function (descriptor, index) {
    return this.f14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).xs = function (descriptor, index) {
    return this.g14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).ys = function (descriptor, index) {
    return this.h14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).zs = function (descriptor, index) {
    return this.i14(this.q13(descriptor, index));
  };
  protoOf(TaggedDecoder).at = function (descriptor, index) {
    return this.k14(this.q13(descriptor, index), descriptor.dr(index));
  };
  protoOf(TaggedDecoder).bt = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.q13(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).dt = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.q13(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).v13 = function () {
    return lastOrNull(this.t13_1);
  };
  protoOf(TaggedDecoder).l14 = function (name) {
    this.t13_1.c1(name);
  };
  protoOf(TaggedDecoder).m14 = function () {
    var r = this.t13_1.y2(get_lastIndex_0(this.t13_1));
    this.u13_1 = true;
    return r;
  };
  function get_NULL() {
    _init_properties_Tuples_kt__dz0qyd();
    return NULL;
  }
  var NULL;
  function MapEntrySerializer$MapEntry(key, value) {
    this.n14_1 = key;
    this.o14_1 = value;
  }
  protoOf(MapEntrySerializer$MapEntry).m1 = function () {
    return this.n14_1;
  };
  protoOf(MapEntrySerializer$MapEntry).n1 = function () {
    return this.o14_1;
  };
  protoOf(MapEntrySerializer$MapEntry).toString = function () {
    return 'MapEntry(' + 'key=' + toString_0(this.n14_1) + ', ' + 'value=' + toString_0(this.o14_1) + ')';
  };
  protoOf(MapEntrySerializer$MapEntry).hashCode = function () {
    var result = this.n14_1 == null ? 0 : hashCode(this.n14_1);
    result = imul(result, 31) + (this.o14_1 == null ? 0 : hashCode(this.o14_1)) | 0;
    return result;
  };
  protoOf(MapEntrySerializer$MapEntry).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapEntrySerializer$MapEntry))
      return false;
    if (!equals(this.n14_1, other.n14_1))
      return false;
    if (!equals(this.o14_1, other.o14_1))
      return false;
    return true;
  };
  function MapEntrySerializer$MapEntrySerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.cq('key', $keySerializer.qp());
      $this$buildSerialDescriptor.cq('value', $valueSerializer.qp());
      return Unit$instance;
    };
  }
  function MapEntrySerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    var tmp = StructureKind$MAP$getInstance();
    this.r14_1 = buildSerialDescriptor('kotlin.collections.Map.Entry', tmp, [], MapEntrySerializer$MapEntrySerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(MapEntrySerializer_0).qp = function () {
    return this.r14_1;
  };
  protoOf(MapEntrySerializer_0).s14 = function (key, value) {
    return new MapEntrySerializer$MapEntry(key, value);
  };
  function PairSerializer$PairSerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.cq('first', $keySerializer.qp());
      $this$buildClassSerialDescriptor.cq('second', $valueSerializer.qp());
      return Unit$instance;
    };
  }
  function PairSerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    this.x14_1 = buildClassSerialDescriptor('kotlin.Pair', [], PairSerializer$PairSerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(PairSerializer_0).qp = function () {
    return this.x14_1;
  };
  protoOf(PairSerializer_0).s14 = function (key, value) {
    return to(key, value);
  };
  function TripleSerializer$decodeSequentially($this, composite) {
    var a = composite.ct($this.b15_1, 0, $this.y14_1);
    var b = composite.ct($this.b15_1, 1, $this.z14_1);
    var c = composite.ct($this.b15_1, 2, $this.a15_1);
    composite.qs($this.b15_1);
    return new Triple(a, b, c);
  }
  function TripleSerializer$decodeStructure($this, composite) {
    var a = get_NULL();
    var b = get_NULL();
    var c = get_NULL();
    mainLoop: while (true) {
      var index = composite.gt($this.b15_1);
      switch (index) {
        case -1:
          break mainLoop;
        case 0:
          a = composite.ct($this.b15_1, 0, $this.y14_1);
          break;
        case 1:
          b = composite.ct($this.b15_1, 1, $this.z14_1);
          break;
        case 2:
          c = composite.ct($this.b15_1, 2, $this.a15_1);
          break;
        default:
          throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
      }
    }
    composite.qs($this.b15_1);
    if (a === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'first' is missing");
    if (b === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'second' is missing");
    if (c === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'third' is missing");
    return new Triple(a, b, c);
  }
  function TripleSerializer$TripleSerializer$descriptor$lambda(this$0) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.cq('first', this$0.y14_1.qp());
      $this$buildClassSerialDescriptor.cq('second', this$0.z14_1.qp());
      $this$buildClassSerialDescriptor.cq('third', this$0.a15_1.qp());
      return Unit$instance;
    };
  }
  function TripleSerializer_0(aSerializer, bSerializer, cSerializer) {
    this.y14_1 = aSerializer;
    this.z14_1 = bSerializer;
    this.a15_1 = cSerializer;
    this.b15_1 = buildClassSerialDescriptor('kotlin.Triple', [], TripleSerializer$TripleSerializer$descriptor$lambda(this));
  }
  protoOf(TripleSerializer_0).qp = function () {
    return this.b15_1;
  };
  protoOf(TripleSerializer_0).rp = function (decoder) {
    var composite = decoder.ps(this.b15_1);
    if (composite.ft()) {
      return TripleSerializer$decodeSequentially(this, composite);
    }
    return TripleSerializer$decodeStructure(this, composite);
  };
  function KeyValueSerializer(keySerializer, valueSerializer) {
    this.t14_1 = keySerializer;
    this.u14_1 = valueSerializer;
  }
  protoOf(KeyValueSerializer).rp = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.qp();
    var composite = decoder.ps(descriptor);
    var tmp$ret$1;
    $l$block: {
      if (composite.ft()) {
        var key = composite.ct(this.qp(), 0, this.t14_1);
        var value = composite.ct(this.qp(), 1, this.u14_1);
        tmp$ret$1 = this.s14(key, value);
        break $l$block;
      }
      var key_0 = get_NULL();
      var value_0 = get_NULL();
      mainLoop: while (true) {
        var idx = composite.gt(this.qp());
        switch (idx) {
          case -1:
            break mainLoop;
          case 0:
            key_0 = composite.ct(this.qp(), 0, this.t14_1);
            break;
          case 1:
            value_0 = composite.ct(this.qp(), 1, this.u14_1);
            break;
          default:
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index: ' + idx);
        }
      }
      if (key_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'key' is missing");
      if (value_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'value' is missing");
      tmp$ret$1 = this.s14(key_0, value_0);
    }
    var result = tmp$ret$1;
    composite.qs(descriptor);
    return result;
  };
  var properties_initialized_Tuples_kt_3vs7ar;
  function _init_properties_Tuples_kt__dz0qyd() {
    var state = properties_initialized_Tuples_kt_3vs7ar;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Tuples_kt_3vs7ar = 0;
    try {
      NULL = new Object();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Tuples_kt_3vs7ar = 2;
      staticInitializationFailure(reason);
    }
  }
  var ULongSerializer$instance;
  function ULongSerializer$getInstance() {
    if (ULongSerializer$instance == null)
      new ULongSerializer();
    return ULongSerializer$instance;
  }
  function ULongSerializer() {
    ULongSerializer$instance = this;
    this.c15_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_5(Long$Companion$getInstance()));
  }
  protoOf(ULongSerializer).qp = function () {
    return this.c15_1;
  };
  protoOf(ULongSerializer).d15 = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.ms(this.c15_1).gs();
    return ULong$__init__impl__fjierw(this_0);
  };
  protoOf(ULongSerializer).rp = function (decoder) {
    return new ULong(this.d15(decoder));
  };
  var UIntSerializer$instance;
  function UIntSerializer$getInstance() {
    if (UIntSerializer$instance == null)
      new UIntSerializer();
    return UIntSerializer$instance;
  }
  function UIntSerializer() {
    UIntSerializer$instance = this;
    this.e15_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_6(IntCompanionObject$instance));
  }
  protoOf(UIntSerializer).qp = function () {
    return this.e15_1;
  };
  protoOf(UIntSerializer).f15 = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.ms(this.e15_1).fs();
    return UInt$__init__impl__unqkj9(this_0);
  };
  protoOf(UIntSerializer).rp = function (decoder) {
    return new UInt(this.f15(decoder));
  };
  var UByteSerializer$instance;
  function UByteSerializer$getInstance() {
    if (UByteSerializer$instance == null)
      new UByteSerializer();
    return UByteSerializer$instance;
  }
  function UByteSerializer() {
    UByteSerializer$instance = this;
    this.g15_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_7(ByteCompanionObject$instance));
  }
  protoOf(UByteSerializer).qp = function () {
    return this.g15_1;
  };
  protoOf(UByteSerializer).h15 = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.ms(this.g15_1).ds();
    return UByte$__init__impl__jlrdug(this_0);
  };
  protoOf(UByteSerializer).rp = function (decoder) {
    return new UByte(this.h15(decoder));
  };
  var UShortSerializer$instance;
  function UShortSerializer$getInstance() {
    if (UShortSerializer$instance == null)
      new UShortSerializer();
    return UShortSerializer$instance;
  }
  function UShortSerializer() {
    UShortSerializer$instance = this;
    this.i15_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_8(ShortCompanionObject$instance));
  }
  protoOf(UShortSerializer).qp = function () {
    return this.i15_1;
  };
  protoOf(UShortSerializer).j15 = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.ms(this.i15_1).es();
    return UShort$__init__impl__7pn4oy(this_0);
  };
  protoOf(UShortSerializer).rp = function (decoder) {
    return new UShort(this.j15(decoder));
  };
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).kq = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.lq(kClass, typeArgumentsSerializers) : $super.lq.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider, hasInterfaceContextualSerializers) {
    SerializersModule.call(this);
    this.l15_1 = class2ContextualFactory;
    this.m15_1 = polyBase2Serializers;
    this.n15_1 = polyBase2DefaultSerializerProvider;
    this.o15_1 = polyBase2NamedSerializers;
    this.p15_1 = polyBase2DefaultDeserializerProvider;
    this.q15_1 = hasInterfaceContextualSerializers;
  }
  protoOf(SerialModuleImpl).jq = function () {
    return this.q15_1;
  };
  protoOf(SerialModuleImpl).it = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.o15_1.s2(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).s2(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = !(tmp_0 == null) && isInterface(tmp_0, KSerializer) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.p15_1.s2(baseClass);
    var tmp1_safe_receiver = !(tmp_1 == null) && typeof tmp_1 === 'function' ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).lq = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.l15_1.s2(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r15(typeArgumentsSerializers);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : null;
  };
  protoOf(SerialModuleImpl).k15 = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.l15_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.n1();
      if (serial instanceof ContextualProvider$Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.u15_1;
        collector.v15(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof ContextualProvider$WithTypeArguments) {
          collector.t15(kclass, serial.s15_1);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = this.m15_1.l1().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.m1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.n1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_1 = classMap.l1().t();
      while (_iterator__ex2g4s_1.u()) {
        var element_1 = _iterator__ex2g4s_1.v();
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.m1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.n1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$15 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.w15(tmp_1, tmp_2, tmp$ret$15);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_2 = this.n15_1.l1().t();
    while (_iterator__ex2g4s_2.u()) {
      var element_2 = _iterator__ex2g4s_2.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.n1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.x15(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_3 = this.p15_1.l1().t();
    while (_iterator__ex2g4s_3.u()) {
      var element_3 = _iterator__ex2g4s_3.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.n1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.y15(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
    }
  };
  function ContextualProvider$Argless(serializer) {
    ContextualProvider.call(this);
    this.u15_1 = serializer;
  }
  protoOf(ContextualProvider$Argless).r15 = function (typeArgumentsSerializers) {
    return this.u15_1;
  };
  protoOf(ContextualProvider$Argless).equals = function (other) {
    var tmp;
    if (other instanceof ContextualProvider$Argless) {
      tmp = equals(other.u15_1, this.u15_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContextualProvider$Argless).hashCode = function () {
    return hashCode(this.u15_1);
  };
  function ContextualProvider$WithTypeArguments(provider) {
    ContextualProvider.call(this);
    this.s15_1 = provider;
  }
  protoOf(ContextualProvider$WithTypeArguments).r15 = function (typeArgumentsSerializers) {
    return this.s15_1(typeArgumentsSerializers);
  };
  function ContextualProvider() {
  }
  var properties_initialized_SerializersModule_kt_fjigjn;
  function _init_properties_SerializersModule_kt__u78ha3() {
    var state = properties_initialized_SerializersModule_kt_fjigjn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersModule_kt_fjigjn = 0;
    try {
      EmptySerializersModule = new SerialModuleImpl(emptyMap(), emptyMap(), emptyMap(), emptyMap(), emptyMap(), false);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersModule_kt_fjigjn = 2;
      staticInitializationFailure(reason);
    }
  }
  function SerializersModuleBuilder() {
    // Inline function 'kotlin.collections.hashMapOf' call
    this.z15_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.a16_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.b16_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.c16_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.d16_1 = HashMap$HashMap_init_$Create$();
    this.e16_1 = false;
  }
  protoOf(SerializersModuleBuilder).v15 = function (kClass, serializer) {
    return this.f16(kClass, new ContextualProvider$Argless(serializer));
  };
  protoOf(SerializersModuleBuilder).t15 = function (kClass, provider) {
    return this.f16(kClass, new ContextualProvider$WithTypeArguments(provider));
  };
  protoOf(SerializersModuleBuilder).w15 = function (baseClass, actualClass, actualSerializer) {
    this.g16(baseClass, actualClass, actualSerializer);
  };
  protoOf(SerializersModuleBuilder).x15 = function (baseClass, defaultSerializerProvider) {
    this.h16(baseClass, defaultSerializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).y15 = function (baseClass, defaultDeserializerProvider) {
    this.i16(baseClass, defaultDeserializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).j16 = function (forClass, provider, allowOverwrite) {
    if (!allowOverwrite) {
      var previous = this.z15_1.s2(forClass);
      if (!(previous == null) && !equals(previous, provider)) {
        throw new SerializerAlreadyRegisteredException('Contextual serializer or serializer provider for ' + toString(forClass) + ' already registered in this module');
      }
    }
    // Inline function 'kotlin.collections.set' call
    this.z15_1.z2(forClass, provider);
    if (isInterface_0(forClass))
      this.e16_1 = true;
  };
  protoOf(SerializersModuleBuilder).f16 = function (forClass, provider, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.j16(forClass, provider, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.j16.call(this, forClass, provider, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).h16 = function (baseClass, defaultSerializerProvider, allowOverwrite) {
    var previous = this.b16_1.s2(baseClass);
    if (!(previous == null) && !equals(previous, defaultSerializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default serializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.b16_1.z2(baseClass, defaultSerializerProvider);
  };
  protoOf(SerializersModuleBuilder).i16 = function (baseClass, defaultDeserializerProvider, allowOverwrite) {
    var previous = this.d16_1.s2(baseClass);
    if (!(previous == null) && !equals(previous, defaultDeserializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default deserializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.d16_1.z2(baseClass, defaultDeserializerProvider);
  };
  protoOf(SerializersModuleBuilder).k16 = function (baseClass, concreteClass, concreteSerializer, allowOverwrite) {
    var name = concreteSerializer.qp().vq();
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.a16_1;
    var value = this_0.s2(baseClass);
    var tmp;
    if (value == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer = HashMap$HashMap_init_$Create$();
      this_0.z2(baseClass, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var baseClassSerializers = tmp;
    // Inline function 'kotlin.collections.getOrPut' call
    var this_1 = this.c16_1;
    var value_0 = this_1.s2(baseClass);
    var tmp_0;
    if (value_0 == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer_0 = HashMap$HashMap_init_$Create$();
      this_1.z2(baseClass, answer_0);
      tmp_0 = answer_0;
    } else {
      tmp_0 = value_0;
    }
    var names = tmp_0;
    var previousSerializer = baseClassSerializers.s2(concreteClass);
    if (!(previousSerializer == null) && !equals(previousSerializer, concreteSerializer)) {
      if (allowOverwrite)
        names.a3(previousSerializer.qp().vq());
      else
        throw SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass);
    }
    var previousByName = names.s2(name);
    if (!(previousByName == null) && !equals(previousByName, concreteSerializer)) {
      // Inline function 'kotlin.sequences.find' call
      var tmp0 = asSequence(baseClassSerializers);
      var tmp$ret$7;
      $l$block: {
        // Inline function 'kotlin.sequences.firstOrNull' call
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element.n1() === previousByName) {
            tmp$ret$7 = element;
            break $l$block;
          }
        }
        tmp$ret$7 = null;
      }
      var tmp0_safe_receiver = tmp$ret$7;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1();
      var tmp_1;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.error' call
        var message = 'Name ' + name + ' is registered in the module but no Kotlin class is associated with it.';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp_1 = tmp1_elvis_lhs;
      }
      var previousClass = tmp_1;
      if (allowOverwrite)
        baseClassSerializers.a3(previousClass);
      else
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$("Multiple polymorphic serializers in a scope of '" + toString(baseClass) + "' " + ("have the same serial name '" + name + "': " + toString(concreteSerializer) + " for '" + toString(concreteClass) + "' and " + toString(previousByName) + " for '" + toString(previousClass) + "'"));
    }
    // Inline function 'kotlin.collections.set' call
    baseClassSerializers.z2(concreteClass, concreteSerializer);
    // Inline function 'kotlin.collections.set' call
    names.z2(name, concreteSerializer);
  };
  protoOf(SerializersModuleBuilder).g16 = function (baseClass, concreteClass, concreteSerializer, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.k16(baseClass, concreteClass, concreteSerializer, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.k16.call(this, baseClass, concreteClass, concreteSerializer, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).mw = function () {
    return new SerialModuleImpl(this.z15_1, this.a16_1, this.b16_1, this.c16_1, this.d16_1, this.e16_1);
  };
  function EmptySerializersModule_0() {
    return get_EmptySerializersModuleLegacyJs();
  }
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, $this) {
    SerializerAlreadyRegisteredException.call($this, 'Serializer for ' + toString(concreteClass) + ' already registered in the scope of ' + toString(baseClass));
    return $this;
  }
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass) {
    var tmp = SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, objectCreate(protoOf(SerializerAlreadyRegisteredException)));
    captureStack(tmp, SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$);
    return tmp;
  }
  function SerializerAlreadyRegisteredException(msg) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(msg, this);
    captureStack(this, SerializerAlreadyRegisteredException);
  }
  function SerializersModuleCollector$SerializersModuleCollector$contextual$lambda($serializer) {
    return function (it) {
      return $serializer;
    };
  }
  function SerializersModuleCollector() {
  }
  function SerializableWith(serializer) {
    this.l16_1 = serializer;
  }
  protoOf(SerializableWith).equals = function (other) {
    if (!(other instanceof SerializableWith))
      return false;
    var tmp = ensureNotNull(other);
    var tmp0_other_with_cast = tmp instanceof SerializableWith ? tmp : THROW_CCE();
    if (!this.l16_1.equals(tmp0_other_with_cast.l16_1))
      return false;
    return true;
  };
  protoOf(SerializableWith).hashCode = function () {
    return imul(getStringHashCode('serializer'), 127) ^ this.l16_1.hashCode();
  };
  protoOf(SerializableWith).toString = function () {
    return '@kotlinx.serialization.SerializableWith(' + 'serializer=' + toString(this.l16_1) + ')';
  };
  function platformSpecificSerializerNotRegistered(_this__u8e3s4) {
    throw SerializationException$SerializationException_init_$Create$_0(notRegisteredMessage(_this__u8e3s4) + 'To get enum serializer on Kotlin/JS, it should be annotated with @Serializable annotation.');
  }
  function isInterface_0(_this__u8e3s4) {
    return get_isInterfaceHack(_this__u8e3s4);
  }
  function compiledSerializerImpl(_this__u8e3s4) {
    var tmp0_elvis_lhs = constructSerializerForGivenTypeArgs(_this__u8e3s4, []);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (_this__u8e3s4 === PrimitiveClasses$getInstance().ob()) {
        tmp_0 = NothingSerializer$getInstance();
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp1_safe_receiver = get_js(_this__u8e3s4).Companion;
        tmp_0 = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.serializer();
      }
      var tmp_1 = tmp_0;
      tmp = !(tmp_1 == null) && isInterface(tmp_1, KSerializer) ? tmp_1 : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function isReferenceArray(rootClass) {
    return rootClass.equals(PrimitiveClasses$getInstance().wb());
  }
  function constructSerializerForGivenTypeArgs(_this__u8e3s4, args) {
    var tmp;
    try {
      // Inline function 'kotlin.reflect.findAssociatedObject' call
      var assocObject = findAssociatedObject(_this__u8e3s4, getKClass(SerializableWith));
      var tmp_0;
      if (!(assocObject == null) && isInterface(assocObject, KSerializer)) {
        tmp_0 = isInterface(assocObject, KSerializer) ? assocObject : THROW_CCE();
      } else {
        if (!(assocObject == null) && isInterface(assocObject, SerializerFactory)) {
          var tmp_1 = assocObject.dz(args.slice());
          tmp_0 = isInterface(tmp_1, KSerializer) ? tmp_1 : THROW_CCE();
        } else {
          tmp_0 = null;
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var e = $p;
      tmp = null;
    }
    return tmp;
  }
  function createCache(factory) {
    return new createCache$1(factory);
  }
  function createParametrizedCache(factory) {
    return new createParametrizedCache$1(factory);
  }
  function getChecked(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function getChecked_0(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices_0(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function toNativeArrayImpl(_this__u8e3s4, eClass) {
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(_this__u8e3s4);
  }
  function estimateCapacityForHashMap(requiredCapacity) {
    return requiredCapacity;
  }
  function initBuiltins() {
    return mapOf([to(PrimitiveClasses$getInstance().xb(), serializer_0(StringCompanionObject$instance)), to(getKClass(Char), serializer_9(Char$Companion$getInstance())), to(PrimitiveClasses$getInstance().ac(), CharArraySerializer()), to(PrimitiveClasses$getInstance().vb(), serializer_10(DoubleCompanionObject$instance)), to(PrimitiveClasses$getInstance().hc(), DoubleArraySerializer()), to(PrimitiveClasses$getInstance().ub(), serializer_11(FloatCompanionObject$instance)), to(PrimitiveClasses$getInstance().gc(), FloatArraySerializer()), to(PrimitiveClasses$getInstance().tb(), serializer_5(Long$Companion$getInstance())), to(PrimitiveClasses$getInstance().fc(), LongArraySerializer()), to(getKClass(ULong), serializer_1(ULong$Companion$getInstance())), to(getKClass(ULongArray), ULongArraySerializer()), to(PrimitiveClasses$getInstance().sb(), serializer_6(IntCompanionObject$instance)), to(PrimitiveClasses$getInstance().dc(), IntArraySerializer()), to(getKClass(UInt), serializer_2(UInt$Companion$getInstance())), to(getKClass(UIntArray), UIntArraySerializer()), to(PrimitiveClasses$getInstance().rb(), serializer_8(ShortCompanionObject$instance)), to(PrimitiveClasses$getInstance().cc(), ShortArraySerializer()), to(getKClass(UShort), serializer_4(UShort$Companion$getInstance())), to(getKClass(UShortArray), UShortArraySerializer()), to(PrimitiveClasses$getInstance().qb(), serializer_7(ByteCompanionObject$instance)), to(PrimitiveClasses$getInstance().bc(), ByteArraySerializer()), to(getKClass(UByte), serializer_3(UByte$Companion$getInstance())), to(getKClass(UByteArray), UByteArraySerializer()), to(PrimitiveClasses$getInstance().pb(), serializer_12(BooleanCompanionObject$instance)), to(PrimitiveClasses$getInstance().zb(), BooleanArraySerializer()), to(getKClass(Unit), serializer_13(Unit$instance)), to(PrimitiveClasses$getInstance().ob(), NothingSerializer()), to(getKClass(Duration), serializer_14(Duration$Companion$getInstance())), to(getKClass(Instant), serializer_15(Instant$Companion$getInstance())), to(getKClass(Uuid), serializer_16(Uuid$Companion$getInstance()))]);
  }
  function get_isInterfaceHack(_this__u8e3s4) {
    if (_this__u8e3s4 === PrimitiveClasses$getInstance().ob())
      return false;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = get_js(_this__u8e3s4).$metadata$;
    return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kind) == 'interface';
  }
  function createCache$1($factory) {
    this.m16_1 = $factory;
  }
  protoOf(createCache$1).mq = function (key) {
    return this.m16_1(key);
  };
  function createParametrizedCache$1($factory) {
    this.n16_1 = $factory;
  }
  protoOf(createParametrizedCache$1).nq = function (key, types) {
    // Inline function 'kotlin.runCatching' call
    var tmp;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = this.n16_1(key, types);
      tmp = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_0 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  //region block: post-declaration
  protoOf(SerialDescriptorImpl).oq = get_isNullable;
  protoOf(SerialDescriptorImpl).xq = get_isInline;
  protoOf(AbstractDecoder).ct = decodeSerializableElement$default;
  protoOf(AbstractDecoder).os = decodeSerializableValue;
  protoOf(AbstractDecoder).ft = decodeSequentially;
  protoOf(AbstractDecoder).ht = decodeCollectionSize;
  protoOf(ListLikeDescriptor).oq = get_isNullable;
  protoOf(ListLikeDescriptor).xq = get_isInline;
  protoOf(ListLikeDescriptor).zq = get_annotations;
  protoOf(MapLikeDescriptor).oq = get_isNullable;
  protoOf(MapLikeDescriptor).xq = get_isInline;
  protoOf(MapLikeDescriptor).zq = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).oq = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).xq = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).vy = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).oq = get_isNullable;
  protoOf(NothingSerialDescriptor).xq = get_isInline;
  protoOf(NothingSerialDescriptor).zq = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).oq = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).xq = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).zq = get_annotations;
  protoOf(TaggedDecoder).ct = decodeSerializableElement$default;
  protoOf(TaggedDecoder).os = decodeSerializableValue;
  protoOf(TaggedDecoder).ft = decodeSequentially;
  protoOf(TaggedDecoder).ht = decodeCollectionSize;
  //endregion
  //region block: init
  properties_initialized_SerializersCache_kt_q8kf25 = 1;
  AbstractDecoder$static_init_state = 1;
  ElementMarker$static_init_state = 1;
  properties_initialized_Platform_common_kt_i7q4ty = 1;
  properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 1;
  properties_initialized_Primitives_kt_6dpii6 = 1;
  NamedValueDecoder$static_init_state = 1;
  TaggedDecoder$static_init_state = 1;
  properties_initialized_Tuples_kt_3vs7ar = 1;
  properties_initialized_SerializersModule_kt_fjigjn = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = PolymorphicKind$SEALED$getInstance;
  _.$_$.b = PrimitiveKind$STRING$getInstance;
  _.$_$.c = SerialKind$CONTEXTUAL$getInstance;
  _.$_$.d = SerialKind$ENUM$getInstance;
  _.$_$.e = StructureKind$CLASS$getInstance;
  _.$_$.f = StructureKind$LIST$getInstance;
  _.$_$.g = StructureKind$MAP$getInstance;
  _.$_$.h = BooleanSerializer$getInstance;
  _.$_$.i = FloatSerializer$getInstance;
  _.$_$.j = IntSerializer$getInstance;
  _.$_$.k = LongSerializer$getInstance;
  _.$_$.l = StringSerializer$getInstance;
  _.$_$.m = AbstractDecoder$static_init;
  _.$_$.n = NamedValueDecoder$static_init;
  _.$_$.o = SerializationException$SerializationException_init_$Init$_0;
  _.$_$.p = SerializationException$SerializationException_init_$Create$_0;
  _.$_$.q = UnknownFieldException$UnknownFieldException_init_$Create$;
  _.$_$.r = ListSerializer;
  _.$_$.s = MapSerializer;
  _.$_$.t = get_nullable;
  _.$_$.u = serializer_0;
  _.$_$.v = serializer_4;
  _.$_$.w = serializer_2;
  _.$_$.x = serializer_3;
  _.$_$.y = serializer_1;
  _.$_$.z = PolymorphicKind;
  _.$_$.a1 = PrimitiveKind;
  _.$_$.b1 = PrimitiveSerialDescriptor;
  _.$_$.c1 = get_annotations;
  _.$_$.d1 = get_isInline;
  _.$_$.e1 = get_isNullable;
  _.$_$.f1 = SerialDescriptor;
  _.$_$.g1 = SerialKind$ENUM;
  _.$_$.h1 = buildClassSerialDescriptor;
  _.$_$.i1 = buildSerialDescriptor;
  _.$_$.j1 = getContextualDescriptor;
  _.$_$.k1 = AbstractDecoder;
  _.$_$.l1 = CompositeDecoder;
  _.$_$.m1 = Decoder;
  _.$_$.n1 = AbstractPolymorphicSerializer;
  _.$_$.o1 = ElementMarker;
  _.$_$.p1 = typeParametersSerializers;
  _.$_$.q1 = GeneratedSerializer;
  _.$_$.r1 = InlinePrimitiveDescriptor;
  _.$_$.s1 = NamedValueDecoder;
  _.$_$.t1 = PluginGeneratedSerialDescriptor;
  _.$_$.u1 = ReferenceArraySerializer;
  _.$_$.v1 = SerializerFactory;
  _.$_$.w1 = createSimpleEnumSerializer;
  _.$_$.x1 = missingFieldExceptionWithNewMessage;
  _.$_$.y1 = throwArrayMissingFieldException;
  _.$_$.z1 = throwMissingFieldException;
  _.$_$.a2 = EmptySerializersModule_0;
  _.$_$.b2 = SerializersModuleBuilder;
  _.$_$.c2 = contextual;
  _.$_$.d2 = SerializersModuleCollector;
  _.$_$.e2 = DeserializationStrategy;
  _.$_$.f2 = KSerializer;
  _.$_$.g2 = MissingFieldException;
  _.$_$.h2 = SerializableWith;
  _.$_$.i2 = SerializationException;
  _.$_$.j2 = findPolymorphicSerializer;
  _.$_$.k2 = serializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
