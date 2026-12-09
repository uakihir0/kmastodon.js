(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './ktor-ktor-http.js', './kotlinx-coroutines-core.js', './ktor-ktor-io.js', './kotlinx-io-kotlinx-io-bytestring.js', './kotlinx-io-kotlinx-io-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-http.js'), require('./kotlinx-coroutines-core.js'), require('./ktor-ktor-io.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'), require('./kotlinx-io-kotlinx-io-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http-cio'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-http-cio'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http-cio'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'ktor-ktor-http-cio'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http-cio'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-http-cio'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http-cio'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-http-cio'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http-cio'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'ktor-ktor-http-cio'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-http-cio'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-http-cio'.");
    }
    globalThis['ktor-ktor-http-cio'] = factory(typeof globalThis['ktor-ktor-http-cio'] === 'undefined' ? {} : globalThis['ktor-ktor-http-cio'], globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-http'], globalThis['kotlinx-coroutines-core'], globalThis['ktor-ktor-io'], globalThis['kotlinx-io-kotlinx-io-bytestring'], globalThis['kotlinx-io-kotlinx-io-core']);
  }
}(function (_, kotlin_kotlin, kotlin_io_ktor_ktor_http, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_io_ktor_ktor_io, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring, kotlin_org_jetbrains_kotlinx_kotlinx_io_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Long = kotlin_kotlin.$_$.lf;
  var VOID = kotlin_kotlin.$_$.c;
  var protoOf = kotlin_kotlin.$_$.sb;
  var MultiPartData = kotlin_io_ktor_ktor_http.$_$.q;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var toString = kotlin_kotlin.$_$.wb;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var abs = kotlin_kotlin.$_$.xb;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.u3;
  var CoroutineImpl = kotlin_kotlin.$_$.y8;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var THROW_CCE = kotlin_kotlin.$_$.qf;
  var SequenceScope = kotlin_kotlin.$_$.tc;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.g8;
  var initMetadataForLambda = kotlin_kotlin.$_$.ya;
  var constructCallableReference = kotlin_kotlin.$_$.la;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.z2;
  var sequence = kotlin_kotlin.$_$.uc;
  var DefaultPool = kotlin_io_ktor_ktor_io.$_$.g1;
  var fill = kotlin_kotlin.$_$.n6;
  var isIntArray = kotlin_kotlin.$_$.hb;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var IllegalStateException = kotlin_kotlin.$_$.kf;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.i4;
  var captureStack = kotlin_kotlin.$_$.da;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.g;
  var endsWith = kotlin_kotlin.$_$.cd;
  var charSequenceLength = kotlin_kotlin.$_$.ia;
  var charSequenceGet = kotlin_kotlin.$_$.ha;
  var Char = kotlin_kotlin.$_$.bf;
  var Char$compareTo_impl_dm7mnv = kotlin_kotlin.$_$.h;
  var contains = kotlin_kotlin.$_$.yc;
  var charSequenceSubSequence = kotlin_kotlin.$_$.ja;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.m;
  var readLineStrictTo = kotlin_io_ktor_ktor_io.$_$.i;
  var equalsLong = kotlin_kotlin.$_$.n9;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.j4;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.va;
  var setOf = kotlin_kotlin.$_$.o7;
  var LineEndingMode$Companion$getInstance = kotlin_io_ktor_ktor_io.$_$.d;
  var LineEndingMode$plus_impl_99mmfn = kotlin_io_ktor_ktor_io.$_$.a;
  var listOf = kotlin_kotlin.$_$.d7;
  var ContentType$MultiPart$getInstance = kotlin_io_ktor_ktor_http.$_$.e;
  var ByteString$ByteString_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.b;
  var IOException$IOException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.c;
  var toString_0 = kotlin_kotlin.$_$.ne;
  var toByte = kotlin_kotlin.$_$.ub;
  var copyOfRange = kotlin_kotlin.$_$.x5;
  var produce = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.x;
  var startsWith = kotlin_kotlin.$_$.zd;
  var readUntil = kotlin_io_ktor_ktor_io.$_$.k;
  var WriterScope = kotlin_io_ktor_ktor_io.$_$.m1;
  var ProducerScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.v;
  var isInterface = kotlin_kotlin.$_$.ib;
  var counted = kotlin_io_ktor_ktor_io.$_$.r1;
  var writer = kotlin_io_ktor_ktor_io.$_$.w1;
  var readBuffer = kotlin_io_ktor_ktor_io.$_$.h;
  var get_remaining = kotlin_io_ktor_ktor_io.$_$.z;
  var compare = kotlin_kotlin.$_$.i9;
  var skipIfFound = kotlin_io_ktor_ktor_io.$_$.l;
  var ByteChannel = kotlin_io_ktor_ktor_io.$_$.i1;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c1;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.o3;
  var close = kotlin_io_ktor_ktor_io.$_$.q1;
  var subtract = kotlin_kotlin.$_$.y9;
  var convertToInt = kotlin_kotlin.$_$.k9;
  var readPacket = kotlin_io_ktor_ktor_io.$_$.j;
  var EOFException$EOFException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.a;
  var copyTo = kotlin_io_ktor_ktor_io.$_$.e;
  var add = kotlin_kotlin.$_$.f9;
  var fromInt = kotlin_kotlin.$_$.o9;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.c1;
  var ByteString = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.c;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.i3;
  var compareTo = kotlin_kotlin.$_$.ka;
  var NoSuchElementException$NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.p4;
  var Collection = kotlin_kotlin.$_$.z4;
  var emptyList = kotlin_kotlin.$_$.k6;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.t3;
  var isCharSequence = kotlin_kotlin.$_$.eb;
  var getStringHashCode = kotlin_kotlin.$_$.ra;
  var CharSequence = kotlin_kotlin.$_$.af;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.m4;
  var NoPoolImpl = kotlin_io_ktor_ktor_io.$_$.h1;
  var charArray = kotlin_kotlin.$_$.fa;
  var shiftLeft = kotlin_kotlin.$_$.v9;
  var NumberFormatException$NumberFormatException_init_$Create$ = kotlin_kotlin.$_$.q4;
  var toString_1 = kotlin_kotlin.$_$.n;
  var charCodeAt = kotlin_kotlin.$_$.ga;
  var HttpMethod$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.j;
  var numberRangeToNumber = kotlin_kotlin.$_$.pb;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.s5;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.y2;
  var numberToLong = kotlin_kotlin.$_$.u9;
  var toLongArray = kotlin_kotlin.$_$.y7;
  var Char$plus_impl_g1l7lx = kotlin_kotlin.$_$.k;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.j;
  var toByteArray_0 = kotlin_kotlin.$_$.t7;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.b;
  var isWhitespace = kotlin_kotlin.$_$.md;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(CIOMultipartDataBase, 'CIOMultipartDataBase', VOID, VOID, [MultiPartData, CoroutineScope], [0, 1]);
  initMetadataForClass(HttpHeadersMap, 'HttpHeadersMap');
  initMetadataForLambda(HeadersData$HeadersData$headersStarts$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(HeadersData, 'HeadersData', HeadersData);
  initMetadataForClass(IntArrayPool$1, VOID, VOID, DefaultPool);
  initMetadataForClass(HeadersDataPool$1, VOID, VOID, DefaultPool);
  initMetadataForClass(ParserException, 'ParserException', VOID, IllegalStateException);
  initMetadataForCoroutine($parseHeadersCOROUTINE$, CoroutineImpl);
  initMetadataForClass(MultipartEvent, 'MultipartEvent', VOID, VOID, VOID, [0]);
  initMetadataForClass(MultipartEvent$Preamble, 'Preamble', VOID, MultipartEvent, VOID, [0]);
  initMetadataForClass(MultipartEvent$MultipartPart, 'MultipartPart', VOID, MultipartEvent, VOID, [0]);
  initMetadataForClass(MultipartEvent$Epilogue, 'Epilogue', VOID, MultipartEvent, VOID, [0]);
  initMetadataForLambda(parseMultipart$slambda$parseMultipart$slambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(parseMultipart$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine($parsePartHeadersImplCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($parsePartBodyImplCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($skipIfFoundReadCountCOROUTINE$, CoroutineImpl);
  initMetadataForClass(AsciiCharTree$Node, 'Node');
  initMetadataForCompanion(AsciiCharTree$Companion);
  initMetadataForClass(AsciiCharTree, 'AsciiCharTree');
  initMetadataForClass(CharArrayBuilder$SubSequenceImpl, 'SubSequenceImpl', VOID, VOID, [CharSequence]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', CharArrayBuilder, VOID, [CharSequence]);
  initMetadataForClass(CharArrayPool$1, VOID, VOID, NoPoolImpl);
  initMetadataForClass(CharArrayPool$2, VOID, VOID, DefaultPool);
  initMetadataForClass(UnsupportedMediaTypeExceptionCIO, 'UnsupportedMediaTypeExceptionCIO', VOID, IOException);
  initMetadataForClass(MutableRange, 'MutableRange');
  //endregion
  function CIOMultipartDataBase(coroutineContext, channel, contentType, contentLength, formFieldLimit) {
    formFieldLimit = formFieldLimit === VOID ? new Long(65536, 0) : formFieldLimit;
    this.c2w_1 = coroutineContext;
    this.d2w_1 = null;
    this.e2w_1 = parseMultipart(this, channel, contentType, contentLength, formFieldLimit);
  }
  protoOf(CIOMultipartDataBase).n1a = function () {
    return this.c2w_1;
  };
  var properties_initialized_ChunkedTransferEncoding_kt_x17w8q;
  function get_IntArrayPool() {
    _init_properties_HttpHeadersMap_kt__hwatby();
    return IntArrayPool;
  }
  var IntArrayPool;
  function get_HeadersDataPool() {
    _init_properties_HttpHeadersMap_kt__hwatby();
    return HeadersDataPool;
  }
  var HeadersDataPool;
  function HttpHeadersMap$thresholdReached($this) {
    return $this.g2w_1 >= $this.h2w_1 * 0.75;
  }
  function HttpHeadersMap$resize($this) {
    var prevSize = $this.g2w_1;
    var prevData = $this.i2w_1;
    $this.g2w_1 = 0;
    $this.h2w_1 = imul($this.h2w_1, 2) | 128;
    // Inline function 'kotlin.apply' call
    var this_0 = get_HeadersDataPool().b28();
    this_0.l2w(imul(prevData.k2w(), 2) | 1);
    $this.i2w_1 = this_0;
    var _iterator__ex2g4s = prevData.m2w().t();
    while (_iterator__ex2g4s.u()) {
      var headerOffset = _iterator__ex2g4s.v();
      $this.o2w(prevData.n2w(headerOffset + 1 | 0), prevData.n2w(headerOffset + 2 | 0), prevData.n2w(headerOffset + 3 | 0), prevData.n2w(headerOffset + 4 | 0));
    }
    get_HeadersDataPool().c28(prevData);
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(prevSize === $this.g2w_1)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  function HttpHeadersMap$headerHasName($this, name, headerOffset) {
    var nameStartIndex = $this.i2w_1.n2w(headerOffset + 1 | 0);
    var nameEndIndex = $this.i2w_1.n2w(headerOffset + 2 | 0);
    return equalsLowerCase($this.f2w_1, nameStartIndex, nameEndIndex, name);
  }
  function HttpHeadersMap(builder) {
    this.f2w_1 = builder;
    this.g2w_1 = 0;
    this.h2w_1 = 0;
    this.i2w_1 = get_HeadersDataPool().b28();
  }
  protoOf(HttpHeadersMap).qd = function (name) {
    if (this.g2w_1 === 0)
      return null;
    // Inline function 'kotlin.math.absoluteValue' call
    var this_0 = hashCodeLowerCase(name);
    var hash = abs(this_0);
    var headerIndex = hash % this.h2w_1 | 0;
    while (!(this.i2w_1.n2w(imul(headerIndex, 6) + 0 | 0) === -1)) {
      if (HttpHeadersMap$headerHasName(this, name, imul(headerIndex, 6))) {
        return this.p2w(imul(headerIndex, 6));
      }
      headerIndex = (headerIndex + 1 | 0) % this.h2w_1 | 0;
    }
    return null;
  };
  protoOf(HttpHeadersMap).q2w = function () {
    return this.i2w_1.m2w();
  };
  protoOf(HttpHeadersMap).o2w = function (nameStartIndex, nameEndIndex, valueStartIndex, valueEndIndex) {
    if (HttpHeadersMap$thresholdReached(this)) {
      HttpHeadersMap$resize(this);
    }
    // Inline function 'kotlin.math.absoluteValue' call
    var this_0 = hashCodeLowerCase(this.f2w_1, nameStartIndex, nameEndIndex);
    var hash = abs(this_0);
    var name = this.f2w_1.c(nameStartIndex, nameEndIndex);
    var headerIndex = hash % this.h2w_1 | 0;
    var sameNameHeaderIndex = -1;
    while (!(this.i2w_1.n2w(imul(headerIndex, 6) + 0 | 0) === -1)) {
      if (HttpHeadersMap$headerHasName(this, name, imul(headerIndex, 6))) {
        sameNameHeaderIndex = headerIndex;
      }
      headerIndex = (headerIndex + 1 | 0) % this.h2w_1 | 0;
    }
    var headerOffset = imul(headerIndex, 6);
    this.i2w_1.y2w(headerOffset + 0 | 0, hash);
    this.i2w_1.y2w(headerOffset + 1 | 0, nameStartIndex);
    this.i2w_1.y2w(headerOffset + 2 | 0, nameEndIndex);
    this.i2w_1.y2w(headerOffset + 3 | 0, valueStartIndex);
    this.i2w_1.y2w(headerOffset + 4 | 0, valueEndIndex);
    this.i2w_1.y2w(headerOffset + 5 | 0, -1);
    if (!(sameNameHeaderIndex === -1)) {
      this.i2w_1.y2w(imul(sameNameHeaderIndex, 6) + 5 | 0, headerIndex);
    }
    this.g2w_1 = this.g2w_1 + 1 | 0;
  };
  protoOf(HttpHeadersMap).z2w = function (headerOffset) {
    var nameStartIndex = this.i2w_1.n2w(headerOffset + 1 | 0);
    var nameEndIndex = this.i2w_1.n2w(headerOffset + 2 | 0);
    return this.f2w_1.c(nameStartIndex, nameEndIndex);
  };
  protoOf(HttpHeadersMap).p2w = function (headerOffset) {
    var valueStartIndex = this.i2w_1.n2w(headerOffset + 3 | 0);
    var valueEndIndex = this.i2w_1.n2w(headerOffset + 4 | 0);
    return this.f2w_1.c(valueStartIndex, valueEndIndex);
  };
  protoOf(HttpHeadersMap).a2x = function () {
    this.g2w_1 = 0;
    this.h2w_1 = 0;
    get_HeadersDataPool().c28(this.i2w_1);
    this.i2w_1 = get_HeadersDataPool().b28();
  };
  protoOf(HttpHeadersMap).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    dumpTo(this, '', this_0);
    return this_0.toString();
  };
  function HeadersData$HeadersData$headersStarts$slambda(this$0, resultContinuation) {
    this.j2x_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HeadersData$HeadersData$headersStarts$slambda).p2x = function ($this$sequence, $completion) {
    return this.q2x($this$sequence, $completion).y8();
  };
  protoOf(HeadersData$HeadersData$headersStarts$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p2x(tmp instanceof SequenceScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HeadersData$HeadersData$headersStarts$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 7;
            this.l2x_1 = 0;
            this.o2x_1 = this.j2x_1.j2w_1.t();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!this.o2x_1.u()) {
              this.q8_1 = 6;
              continue $sm;
            }

            this.n2x_1 = this.o2x_1.v();
            this.m2x_1 = 0;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            if (!(this.m2x_1 < this.n2x_1.length)) {
              this.q8_1 = 5;
              continue $sm;
            }

            if (!(this.j2x_1.n2w(this.l2x_1 + 0 | 0) === -1)) {
              this.q8_1 = 3;
              suspendResult = this.k2x_1.kg(this.l2x_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 4;
              continue $sm;
            }

          case 3:
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.m2x_1 = this.m2x_1 + 6 | 0;
            this.l2x_1 = this.l2x_1 + 6 | 0;
            this.q8_1 = 2;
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
  protoOf(HeadersData$HeadersData$headersStarts$slambda).q2x = function ($this$sequence, completion) {
    var i = new HeadersData$HeadersData$headersStarts$slambda(this.j2x_1, completion);
    i.k2x_1 = $this$sequence;
    return i;
  };
  function HeadersData$HeadersData$headersStarts$slambda_0(this$0, resultContinuation) {
    var i = new HeadersData$HeadersData$headersStarts$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$sequence, $completion) {
      return i.p2x($this$sequence, $completion);
    }, 1);
  }
  function HeadersData() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.j2w_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(HeadersData).k2w = function () {
    return this.j2w_1.d1();
  };
  protoOf(HeadersData).l2w = function (subArraysCount) {
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < subArraysCount)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.j2w_1.c1(get_IntArrayPool().b28());
      }
       while (inductionVariable < subArraysCount);
  };
  protoOf(HeadersData).n2w = function (index) {
    return this.j2w_1.h1(index / 768 | 0)[index % 768 | 0];
  };
  protoOf(HeadersData).y2w = function (index, value) {
    this.j2w_1.h1(index / 768 | 0)[index % 768 | 0] = value;
  };
  protoOf(HeadersData).m2w = function () {
    return sequence(HeadersData$HeadersData$headersStarts$slambda_0(this, null));
  };
  protoOf(HeadersData).a2x = function () {
    var _iterator__ex2g4s = this.j2w_1.t();
    while (_iterator__ex2g4s.u()) {
      var array = _iterator__ex2g4s.v();
      get_IntArrayPool().c28(array);
    }
    this.j2w_1.v2();
  };
  function dumpTo(_this__u8e3s4, indent, out) {
    _init_properties_HttpHeadersMap_kt__hwatby();
    var _iterator__ex2g4s = _this__u8e3s4.q2w().t();
    while (_iterator__ex2g4s.u()) {
      var offset = _iterator__ex2g4s.v();
      out.b1(indent);
      out.b1(_this__u8e3s4.z2w(offset));
      out.b1(' => ');
      out.b1(_this__u8e3s4.p2w(offset));
      out.b1('\n');
    }
  }
  function IntArrayPool$1() {
    DefaultPool.call(this, 1000);
  }
  protoOf(IntArrayPool$1).u27 = function () {
    var tmp = 0;
    var tmp_0 = new Int32Array(768);
    while (tmp < 768) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  };
  protoOf(IntArrayPool$1).u2x = function (instance) {
    fill(instance, -1);
    return protoOf(DefaultPool).z27.call(this, instance);
  };
  protoOf(IntArrayPool$1).z27 = function (instance) {
    return this.u2x(isIntArray(instance) ? instance : THROW_CCE());
  };
  function HeadersDataPool$1() {
    DefaultPool.call(this, 1000);
  }
  protoOf(HeadersDataPool$1).u27 = function () {
    return new HeadersData();
  };
  protoOf(HeadersDataPool$1).y2x = function (instance) {
    instance.a2x();
    return protoOf(DefaultPool).z27.call(this, instance);
  };
  protoOf(HeadersDataPool$1).z27 = function (instance) {
    return this.y2x(instance instanceof HeadersData ? instance : THROW_CCE());
  };
  var properties_initialized_HttpHeadersMap_kt_kotj4w;
  function _init_properties_HttpHeadersMap_kt__hwatby() {
    var state = properties_initialized_HttpHeadersMap_kt_kotj4w;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpHeadersMap_kt_kotj4w = 0;
    try {
      IntArrayPool = new IntArrayPool$1();
      HeadersDataPool = new HeadersDataPool$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpHeadersMap_kt_kotj4w = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_hostForbiddenSymbols() {
    _init_properties_HttpParser_kt__gbdom1();
    return hostForbiddenSymbols;
  }
  var hostForbiddenSymbols;
  var httpLineEndings;
  var versions;
  function ParserException(message) {
    IllegalStateException$IllegalStateException_init_$Init$(message, this);
    captureStack(this, ParserException);
  }
  function parseHeaders(input, builder, range, $completion) {
    range = range === VOID ? new MutableRange(0, 0) : range;
    return (new $parseHeadersCOROUTINE$(input, builder, range, $completion)).y8();
  }
  function parseHeaderName(text, range) {
    _init_properties_HttpParser_kt__gbdom1();
    var index = range.m2y_1;
    var end = range.n2y_1;
    while (index < end) {
      var ch = text.b(index);
      if (ch === Char$__init__impl__fq95zl(58) && !(index === range.m2y_1)) {
        range.m2y_1 = index + 1 | 0;
        return index;
      }
      if (isDelimiter(ch)) {
        parseHeaderNameFailed(text, index, range.m2y_1, ch);
      }
      index = index + 1 | 0;
    }
    noColonFound(text, range);
  }
  function parseHeaderValue(text, range) {
    _init_properties_HttpParser_kt__gbdom1();
    var start = range.m2y_1;
    var end = range.n2y_1;
    var index = start;
    index = skipSpacesAndHorizontalTabs(text, index, end);
    if (index >= end) {
      range.m2y_1 = end;
      return Unit$instance;
    }
    var valueStart = index;
    var valueLastIndex = index;
    while (index < end) {
      var ch = text.b(index);
      if (ch !== Char$__init__impl__fq95zl(9) && ch !== Char$__init__impl__fq95zl(32))
        if (ch === Char$__init__impl__fq95zl(13) || ch === Char$__init__impl__fq95zl(10)) {
          characterIsNotAllowed(text, ch);
        } else
          valueLastIndex = index;
      index = index + 1 | 0;
    }
    range.m2y_1 = valueStart;
    range.n2y_1 = valueLastIndex + 1 | 0;
  }
  function validateHostHeader(host) {
    _init_properties_HttpParser_kt__gbdom1();
    if (endsWith(host, ':')) {
      throw new ParserException("Host header with ':' should contains port: " + toString(host));
    }
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.any' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(host)) {
        var element = charSequenceGet(host, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (get_hostForbiddenSymbols().j2(new Char(element))) {
          tmp$ret$0 = true;
          break $l$block;
        }
      }
      tmp$ret$0 = false;
    }
    if (tmp$ret$0) {
      throw new ParserException('Host cannot contain any of the following symbols: ' + toString(get_hostForbiddenSymbols()));
    }
  }
  function isDelimiter(ch) {
    _init_properties_HttpParser_kt__gbdom1();
    return Char$compareTo_impl_dm7mnv(ch, Char$__init__impl__fq95zl(32)) <= 0 || contains('"(),/:;<=>?@[\\]{}', ch);
  }
  function parseHeaderNameFailed(text, index, start, ch) {
    _init_properties_HttpParser_kt__gbdom1();
    if (ch === Char$__init__impl__fq95zl(58)) {
      throw new ParserException('Empty header names are not allowed as per RFC7230.');
    }
    if (index === start) {
      throw new ParserException('Multiline headers via line folding is not supported since it is deprecated as per RFC7230.');
    }
    characterIsNotAllowed(text, ch);
  }
  function noColonFound(text, range) {
    _init_properties_HttpParser_kt__gbdom1();
    var tmp2 = range.m2y_1;
    // Inline function 'kotlin.text.substring' call
    var endIndex = range.n2y_1;
    var tmp$ret$0 = toString(charSequenceSubSequence(text, tmp2, endIndex));
    throw new ParserException('No colon in HTTP header in ' + tmp$ret$0 + ' in builder: \n' + toString(text));
  }
  function characterIsNotAllowed(text, ch) {
    _init_properties_HttpParser_kt__gbdom1();
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(ch);
    throw new ParserException('Character with code ' + (tmp$ret$0 & 255) + ' is not allowed in header names, \n' + toString(text));
  }
  function $parseHeadersCOROUTINE$(input, builder, range, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h2y_1 = input;
    this.i2y_1 = builder;
    this.j2y_1 = range;
  }
  protoOf($parseHeadersCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 7;
            this.k2y_1 = new HttpHeadersMap(this.i2y_1);
            this.r8_1 = 6;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.q8_1 = 5;
              continue $sm;
            }

            this.q8_1 = 2;
            suspendResult = readLineStrictTo(this.h2y_1, this.i2y_1, new Long(8192, 0), VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var ARGUMENT = suspendResult;
            if (equalsLong(ARGUMENT, new Long(-1, -1))) {
              this.k2y_1.a2x();
              return null;
            } else {
              this.q8_1 = 3;
              continue $sm;
            }

          case 3:
            this.j2y_1.n2y_1 = this.i2y_1.x2w_1;
            this.l2y_1 = this.j2y_1.n2y_1 - this.j2y_1.m2y_1 | 0;
            if (this.l2y_1 === 0) {
              this.q8_1 = 5;
              continue $sm;
            } else {
              this.q8_1 = 4;
              continue $sm;
            }

          case 4:
            if (this.l2y_1 >= 8192) {
              var message = 'Header line length limit exceeded';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }

            var nameStart = this.j2y_1.m2y_1;
            var nameEnd = parseHeaderName(this.i2y_1, this.j2y_1);
            var headerEnd = this.j2y_1.n2y_1;
            parseHeaderValue(this.i2y_1, this.j2y_1);
            var valueStart = this.j2y_1.m2y_1;
            var valueEnd = this.j2y_1.n2y_1;
            this.j2y_1.m2y_1 = headerEnd;
            this.k2y_1.o2w(nameStart, nameEnd, valueStart, valueEnd);
            this.q8_1 = 1;
            continue $sm;
          case 5:
            var host = this.k2y_1.qd('Host');
            if (!(host == null)) {
              validateHostHeader(host);
            }

            return this.k2y_1;
          case 6:
            this.r8_1 = 7;
            if (this.t8_1 instanceof Error) {
              var t = this.t8_1;
              this.k2y_1.a2x();
              throw t;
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
  var properties_initialized_HttpParser_kt_uedryv;
  function _init_properties_HttpParser_kt__gbdom1() {
    var state = properties_initialized_HttpParser_kt_uedryv;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpParser_kt_uedryv = 0;
    try {
      hostForbiddenSymbols = setOf([new Char(Char$__init__impl__fq95zl(47)), new Char(Char$__init__impl__fq95zl(63)), new Char(Char$__init__impl__fq95zl(35)), new Char(Char$__init__impl__fq95zl(64))]);
      httpLineEndings = LineEndingMode$plus_impl_99mmfn(LineEndingMode$Companion$getInstance().h27_1, LineEndingMode$Companion$getInstance().g27_1);
      versions = AsciiCharTree$Companion$instance.o2y(listOf(['HTTP/1.0', 'HTTP/1.1']));
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpParser_kt_uedryv = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_CrLf() {
    _init_properties_Multipart_kt__ato98a();
    return CrLf;
  }
  var CrLf;
  function get_PrefixString() {
    _init_properties_Multipart_kt__ato98a();
    return PrefixString;
  }
  var PrefixString;
  function MultipartEvent$Preamble(body) {
    MultipartEvent.call(this);
    this.p2y_1 = body;
  }
  function MultipartEvent$MultipartPart(headers, body) {
    MultipartEvent.call(this);
    this.q2y_1 = headers;
    this.r2y_1 = body;
  }
  function MultipartEvent$Epilogue(body) {
    MultipartEvent.call(this);
    this.s2y_1 = body;
  }
  function MultipartEvent() {
  }
  function parseMultipart(_this__u8e3s4, input, contentType, contentLength, maxPartSize) {
    maxPartSize = maxPartSize === VOID ? new Long(-1, 2147483647) : maxPartSize;
    _init_properties_Multipart_kt__ato98a();
    if (!ContentType$MultiPart$getInstance().t2i(contentType)) {
      throw new UnsupportedMediaTypeExceptionCIO('Failed to parse multipart: Content-Type should be multipart/* but it is ' + toString(contentType));
    }
    var boundaryByteBuffer = parseBoundaryInternal(contentType);
    var boundaryBytes = ByteString$ByteString_init_$Create$(boundaryByteBuffer);
    return parseMultipart_0(_this__u8e3s4, boundaryBytes, input, contentLength, maxPartSize);
  }
  function parseBoundaryInternal(contentType) {
    _init_properties_Multipart_kt__ato98a();
    var boundaryParameter = findBoundary(contentType);
    if (boundaryParameter === -1) {
      throw IOException$IOException_init_$Create$("Failed to parse multipart: Content-Type's boundary parameter is missing");
    }
    var boundaryStart = boundaryParameter + 9 | 0;
    var boundaryBytes = new Int8Array(74);
    var position = {_v: 0};
    parseBoundaryInternal$put(position, boundaryBytes, 13);
    parseBoundaryInternal$put(position, boundaryBytes, 10);
    parseBoundaryInternal$put(position, boundaryBytes, 45);
    parseBoundaryInternal$put(position, boundaryBytes, 45);
    var state = 0;
    var inductionVariable = boundaryStart;
    var last = charSequenceLength(contentType);
    if (inductionVariable < last)
      loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ch = charSequenceGet(contentType, i);
        // Inline function 'kotlin.code' call
        var v = Char$toInt_impl_972ymf(ch) & 65535;
        if ((v & 65535) > 127) {
          throw IOException$IOException_init_$Create$('Failed to parse multipart: wrong boundary byte 0x' + toString_0(v, 16) + ' - should be 7bit character');
        }
        switch (state) {
          case 0:
            if (ch !== Char$__init__impl__fq95zl(32))
              if (ch === Char$__init__impl__fq95zl(34)) {
                state = 2;
              } else if (ch === Char$__init__impl__fq95zl(59) || ch === Char$__init__impl__fq95zl(44)) {
                break loop;
              } else {
                state = 1;
                parseBoundaryInternal$put(position, boundaryBytes, toByte(v));
              }

            break;
          case 1:
            if (ch === Char$__init__impl__fq95zl(32) || ch === Char$__init__impl__fq95zl(44) || ch === Char$__init__impl__fq95zl(59)) {
              break loop;
            } else {
              parseBoundaryInternal$put(position, boundaryBytes, toByte(v));
            }

            break;
          case 2:
            if (ch === Char$__init__impl__fq95zl(92)) {
              state = 3;
            } else if (ch === Char$__init__impl__fq95zl(34)) {
              break loop;
            } else {
              parseBoundaryInternal$put(position, boundaryBytes, toByte(v));
            }

            break;
          case 3:
            parseBoundaryInternal$put(position, boundaryBytes, toByte(v));
            state = 2;
            break;
        }
      }
       while (inductionVariable < last);
    if (position._v === 4) {
      throw IOException$IOException_init_$Create$('Empty multipart boundary is not allowed');
    }
    return copyOfRange(boundaryBytes, 0, position._v);
  }
  function parseMultipart_0(_this__u8e3s4, boundaryPrefixed, input, totalLength, maxPartSize) {
    _init_properties_Multipart_kt__ato98a();
    return produce(_this__u8e3s4, VOID, VOID, parseMultipart$slambda_0(input, boundaryPrefixed, maxPartSize, totalLength, null));
  }
  function findBoundary(contentType) {
    _init_properties_Multipart_kt__ato98a();
    var state = 0;
    var paramNameCount = 0;
    var inductionVariable = 0;
    var last = charSequenceLength(contentType) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ch = charSequenceGet(contentType, i);
        switch (state) {
          case 0:
            if (ch === Char$__init__impl__fq95zl(59)) {
              state = 1;
              paramNameCount = 0;
            }

            break;
          case 1:
            if (ch === Char$__init__impl__fq95zl(61)) {
              state = 2;
            } else if (ch === Char$__init__impl__fq95zl(59)) {
              paramNameCount = 0;
            } else if (ch === Char$__init__impl__fq95zl(44)) {
              state = 0;
            } else if (ch !== Char$__init__impl__fq95zl(32))
              if (paramNameCount === 0 && startsWith(contentType, 'boundary=', i, true)) {
                return i;
              } else {
                paramNameCount = paramNameCount + 1 | 0;
              }

            break;
          case 2:
            if (ch === Char$__init__impl__fq95zl(34))
              state = 3;
            else if (ch === Char$__init__impl__fq95zl(44))
              state = 0;
            else if (ch === Char$__init__impl__fq95zl(59)) {
              state = 1;
              paramNameCount = 0;
            }

            break;
          case 3:
            if (ch === Char$__init__impl__fq95zl(34)) {
              state = 1;
              paramNameCount = 0;
            } else if (ch === Char$__init__impl__fq95zl(92)) {
              state = 4;
            }

            break;
          case 4:
            state = 3;
            break;
        }
      }
       while (inductionVariable <= last);
    return -1;
  }
  function parsePreambleImpl(boundary, input, output, limit, $completion) {
    limit = limit === VOID ? new Long(-1, 2147483647) : limit;
    return readUntil(input, boundary, output, limit, true, $completion);
  }
  function parsePartHeadersImpl(input, $completion) {
    return (new $parsePartHeadersImplCOROUTINE$(input, $completion)).y8();
  }
  function parsePartBodyImpl(boundaryPrefixed, input, output, headers, limit, $completion) {
    return (new $parsePartBodyImplCOROUTINE$(boundaryPrefixed, input, output, headers, limit, $completion)).y8();
  }
  function skipIfFoundReadCount(_this__u8e3s4, prefix, $completion) {
    return (new $skipIfFoundReadCountCOROUTINE$(_this__u8e3s4, prefix, $completion)).y8();
  }
  function throwLimitExceeded(actual, limit) {
    _init_properties_Multipart_kt__ato98a();
    throw IOException$IOException_init_$Create$('Multipart content length exceeds limit ' + actual.toString() + ' > ' + limit.toString() + '; ' + "limit is defined using 'formFieldLimit' argument");
  }
  function parseBoundaryInternal$put(position, boundaryBytes, value) {
    if (position._v >= boundaryBytes.length) {
      throw IOException$IOException_init_$Create$("Failed to parse multipart: boundary shouldn't be longer than 70 characters");
    }
    var _unary__edvuaz = position._v;
    position._v = _unary__edvuaz + 1 | 0;
    boundaryBytes[_unary__edvuaz] = value;
  }
  function parseMultipart$slambda$parseMultipart$slambda$slambda($firstBoundary, $countedInput, resultContinuation) {
    this.m30_1 = $firstBoundary;
    this.n30_1 = $countedInput;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(parseMultipart$slambda$parseMultipart$slambda$slambda).p30 = function ($this$writer, $completion) {
    return this.q30($this$writer, $completion).y8();
  };
  protoOf(parseMultipart$slambda$parseMultipart$slambda$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p30(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(parseMultipart$slambda$parseMultipart$slambda$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = parsePreambleImpl(this.m30_1, this.n30_1, this.o30_1.k25_1, new Long(8193, 0), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q8_1 = 2;
            suspendResult = this.o30_1.k25_1.w1x(this);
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
  protoOf(parseMultipart$slambda$parseMultipart$slambda$slambda).q30 = function ($this$writer, completion) {
    var i = new parseMultipart$slambda$parseMultipart$slambda$slambda(this.m30_1, this.n30_1, completion);
    i.o30_1 = $this$writer;
    return i;
  };
  function parseMultipart$slambda$parseMultipart$slambda$slambda_0($firstBoundary, $countedInput, resultContinuation) {
    var i = new parseMultipart$slambda$parseMultipart$slambda$slambda($firstBoundary, $countedInput, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.p30($this$writer, $completion);
    }, 1);
  }
  function parseMultipart$slambda($input, $boundaryPrefixed, $maxPartSize, $totalLength, resultContinuation) {
    this.z30_1 = $input;
    this.a31_1 = $boundaryPrefixed;
    this.b31_1 = $maxPartSize;
    this.c31_1 = $totalLength;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(parseMultipart$slambda).l31 = function ($this$produce, $completion) {
    return this.m31($this$produce, $completion).y8();
  };
  protoOf(parseMultipart$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l31(isInterface(tmp, ProducerScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(parseMultipart$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 25;
            this.e31_1 = counted(this.z30_1);
            this.f31_1 = this.e31_1.e27();
            this.j31_1 = this.a31_1.u16(get_PrefixString().d1());
            this.q8_1 = 1;
            suspendResult = readBuffer(writer(this.d31_1, VOID, VOID, parseMultipart$slambda$parseMultipart$slambda$slambda_0(this.j31_1, this.e31_1, null)).p1z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var preambleData = suspendResult;
            if (compare(get_remaining(preambleData), new Long(0, 0)) > 0) {
              this.q8_1 = 2;
              suspendResult = this.d31_1.l1r(new MultipartEvent$Preamble(preambleData), this);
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
            this.q8_1 = 4;
            continue $sm;
          case 4:
            if (!this.e31_1.r1x()) {
              this.q8_1 = 5;
              suspendResult = skipIfFound(this.e31_1, get_PrefixString(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.k31_1 = false;
              this.q8_1 = 6;
              continue $sm;
            }

          case 5:
            this.k31_1 = !suspendResult;
            this.q8_1 = 6;
            continue $sm;
          case 6:
            if (!this.k31_1) {
              this.q8_1 = 15;
              continue $sm;
            }

            this.q8_1 = 7;
            suspendResult = skipIfFound(this.e31_1, get_CrLf(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            this.q8_1 = 8;
            suspendResult = skipIfFound(this.e31_1, this.j31_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            if (suspendResult) {
              this.q8_1 = 4;
              continue $sm;
            } else {
              this.q8_1 = 9;
              continue $sm;
            }

          case 9:
            this.g31_1 = new ByteChannel();
            this.i31_1 = CompletableDeferred();
            var part = new MultipartEvent$MultipartPart(this.i31_1, this.g31_1);
            this.q8_1 = 10;
            suspendResult = this.d31_1.l1r(part, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.h31_1 = null;
            this.r8_1 = 14;
            this.q8_1 = 11;
            suspendResult = parsePartHeadersImpl(this.e31_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            this.h31_1 = suspendResult;
            if (!this.i31_1.d1h(this.h31_1)) {
              this.h31_1.a2x();
              throw CancellationException$CancellationException_init_$Create$('Multipart processing has been cancelled');
            }

            this.q8_1 = 12;
            suspendResult = parsePartBodyImpl(this.a31_1, this.e31_1, this.g31_1, this.h31_1, this.b31_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 12:
            this.g31_1.g4();
            this.r8_1 = 25;
            this.q8_1 = 13;
            continue $sm;
          case 13:
            this.r8_1 = 25;
            this.q8_1 = 4;
            continue $sm;
          case 14:
            this.r8_1 = 25;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              if (this.i31_1.e1h(cause)) {
                var tmp0_safe_receiver = this.h31_1;
                if (tmp0_safe_receiver == null)
                  null;
                else {
                  tmp0_safe_receiver.a2x();
                }
              }
              close(this.g31_1, cause);
              throw cause;
            } else {
              throw this.t8_1;
            }

          case 15:
            this.q8_1 = 16;
            suspendResult = skipIfFound(this.e31_1, get_CrLf(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 16:
            this.q8_1 = 17;
            suspendResult = skipIfFound(this.e31_1, get_CrLf(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 17:
            if (!(this.c31_1 == null)) {
              var consumedExceptEpilogue = subtract(this.e31_1.e27(), this.f31_1);
              var size = subtract(this.c31_1, consumedExceptEpilogue);
              if (compare(size, new Long(2147483647, 0)) > 0)
                throw IOException$IOException_init_$Create$('Failed to parse multipart: prologue is too long');
              if (compare(size, new Long(0, 0)) > 0) {
                this.q8_1 = 21;
                suspendResult = readPacket(this.e31_1, convertToInt(size), this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.q8_1 = 23;
                continue $sm;
              }
            } else {
              this.q8_1 = 18;
              suspendResult = readBuffer(this.e31_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 18:
            var epilogueContent = suspendResult;
            if (!epilogueContent.c17()) {
              this.q8_1 = 19;
              suspendResult = this.d31_1.l1r(new MultipartEvent$Epilogue(epilogueContent), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 20;
              continue $sm;
            }

          case 19:
            this.q8_1 = 20;
            continue $sm;
          case 20:
            this.q8_1 = 24;
            continue $sm;
          case 21:
            var ARGUMENT = suspendResult;
            var ARGUMENT_0 = new MultipartEvent$Epilogue(ARGUMENT);
            this.q8_1 = 22;
            suspendResult = this.d31_1.l1r(ARGUMENT_0, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 22:
            this.q8_1 = 23;
            continue $sm;
          case 23:
            this.q8_1 = 24;
            continue $sm;
          case 24:
            return Unit$instance;
          case 25:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 25) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  protoOf(parseMultipart$slambda).m31 = function ($this$produce, completion) {
    var i = new parseMultipart$slambda(this.z30_1, this.a31_1, this.b31_1, this.c31_1, completion);
    i.d31_1 = $this$produce;
    return i;
  };
  function parseMultipart$slambda_0($input, $boundaryPrefixed, $maxPartSize, $totalLength, resultContinuation) {
    var i = new parseMultipart$slambda($input, $boundaryPrefixed, $maxPartSize, $totalLength, resultContinuation);
    return constructCallableReference(function ($this$produce, $completion) {
      return i.l31($this$produce, $completion);
    }, 1);
  }
  function $parsePartHeadersImplCOROUTINE$(input, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b2z_1 = input;
  }
  protoOf($parsePartHeadersImplCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.c2z_1 = new CharArrayBuilder();
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = parseHeaders(this.b2z_1, this.c2z_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp0_elvis_lhs = suspendResult;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              throw EOFException$EOFException_init_$Create$('Failed to parse multipart headers: unexpected end of stream');
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            return tmp_0;
          case 2:
            this.r8_1 = 3;
            if (this.t8_1 instanceof Error) {
              var t = this.t8_1;
              this.c2z_1.a2x();
              throw t;
            } else {
              throw this.t8_1;
            }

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
  function $parsePartBodyImplCOROUTINE$(boundaryPrefixed, input, output, headers, limit, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l2z_1 = boundaryPrefixed;
    this.m2z_1 = input;
    this.n2z_1 = output;
    this.o2z_1 = headers;
    this.p2z_1 = limit;
  }
  protoOf($parsePartBodyImplCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            var tmp0_safe_receiver = this.o2z_1.qd('Content-Length');
            var contentLength = tmp0_safe_receiver == null ? null : parseDecLong(tmp0_safe_receiver);
            if (contentLength == null) {
              this.q8_1 = 3;
              suspendResult = readUntil(this.m2z_1, this.l2z_1, this.n2z_1, this.p2z_1, true, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              var containsUpper = this.p2z_1;
              if (compare(new Long(0, 0), contentLength) <= 0 ? compare(contentLength, containsUpper) <= 0 : false) {
                this.q8_1 = 1;
                suspendResult = copyTo(this.m2z_1, this.n2z_1, contentLength, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                throwLimitExceeded(contentLength, this.p2z_1);
              }
            }

            break;
          case 1:
            this.s2z_1 = suspendResult;
            this.q8_1 = 2;
            suspendResult = skipIfFoundReadCount(this.m2z_1, this.l2z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var ARGUMENT = suspendResult;
            this.r2z_1 = add(this.s2z_1, ARGUMENT);
            this.q8_1 = 4;
            continue $sm;
          case 3:
            this.r2z_1 = suspendResult;
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.q2z_1 = this.r2z_1;
            this.q8_1 = 5;
            suspendResult = this.n2z_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            return this.q2z_1;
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
  function $skipIfFoundReadCountCOROUTINE$(_this__u8e3s4, prefix, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b30_1 = _this__u8e3s4;
    this.c30_1 = prefix;
  }
  protoOf($skipIfFoundReadCountCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            this.q8_1 = 1;
            suspendResult = skipIfFound(this.b30_1, this.c30_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (suspendResult) {
              this.d30_1 = fromInt(this.c30_1.d1());
              this.q8_1 = 2;
              continue $sm;
            } else {
              this.d30_1 = new Long(0, 0);
              this.q8_1 = 2;
              continue $sm;
            }

          case 2:
            return this.d30_1;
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
  var properties_initialized_Multipart_kt_wu0sh0;
  function _init_properties_Multipart_kt__ato98a() {
    var state = properties_initialized_Multipart_kt_wu0sh0;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Multipart_kt_wu0sh0 = 0;
    try {
      CrLf = ByteString$ByteString_init_$Create$(toByteArray('\r\n'));
      PrefixString = ByteString(new Int8Array([45, 45]));
    } catch ($p) {
      var reason = $p;
      properties_initialized_Multipart_kt_wu0sh0 = 2;
      staticInitializationFailure(reason);
    }
  }
  var AsciiCharTree$Companion$instance;
  function AsciiCharTree$Companion$build($this, resultList, from, maxLength, idx, length, charAt) {
    // Inline function 'kotlin.collections.groupBy' call
    // Inline function 'kotlin.collections.groupByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$();
    var _iterator__ex2g4s = from.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var key = charAt(element, idx);
      // Inline function 'kotlin.collections.getOrPut' call
      var value = destination.s2(key);
      var tmp;
      if (value == null) {
        var answer = ArrayList$ArrayList_init_$Create$();
        destination.z2(key, answer);
        tmp = answer;
      } else {
        tmp = value;
      }
      var list = tmp;
      list.c1(element);
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = destination.l1().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.collections.component1' call
      var ch = element_0.m1().x1_1;
      // Inline function 'kotlin.collections.component2' call
      var list_0 = element_0.n1();
      var nextIdx = idx + 1 | 0;
      var children = ArrayList$ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s_1 = list_0.t();
      while (_iterator__ex2g4s_1.u()) {
        var element_1 = _iterator__ex2g4s_1.v();
        if (length(element_1) > nextIdx) {
          destination_0.c1(element_1);
        }
      }
      AsciiCharTree$Companion$build(AsciiCharTree$Companion$instance, children, destination_0, maxLength, nextIdx, length, charAt);
      children.p5();
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_1 = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s_2 = list_0.t();
      while (_iterator__ex2g4s_2.u()) {
        var element_2 = _iterator__ex2g4s_2.v();
        if (length(element_2) === nextIdx) {
          destination_1.c1(element_2);
        }
      }
      resultList.c1(new AsciiCharTree$Node(ch, destination_1, children));
    }
  }
  function AsciiCharTree$Companion$AsciiCharTree$Companion$build$lambda(it) {
    return charSequenceLength(it);
  }
  function AsciiCharTree$Companion$AsciiCharTree$Companion$build$lambda_0(s, idx) {
    return new Char(charSequenceGet(s, idx));
  }
  function AsciiCharTree$Node(ch, exact, children) {
    this.n31_1 = ch;
    this.o31_1 = exact;
    this.p31_1 = children;
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = Array(256);
    while (tmp < 256) {
      var tmp_1 = tmp;
      var tmp0 = this.p31_1;
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.collections.singleOrNull' call
        var single = null;
        var found = false;
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          // Inline function 'kotlin.code' call
          var this_0 = element.n31_1;
          if (Char$toInt_impl_972ymf(this_0) === tmp_1) {
            if (found) {
              tmp$ret$2 = null;
              break $l$block_0;
            }
            single = element;
            found = true;
          }
        }
        if (!found) {
          tmp$ret$2 = null;
          break $l$block_0;
        }
        tmp$ret$2 = single;
      }
      tmp_0[tmp_1] = tmp$ret$2;
      tmp = tmp + 1 | 0;
    }
    this.q31_1 = tmp_0;
  }
  function AsciiCharTree$Companion() {
  }
  protoOf(AsciiCharTree$Companion).o2y = function (from) {
    var tmp = AsciiCharTree$Companion$AsciiCharTree$Companion$build$lambda;
    return this.r31(from, tmp, AsciiCharTree$Companion$AsciiCharTree$Companion$build$lambda_0);
  };
  protoOf(AsciiCharTree$Companion).r31 = function (from, length, charAt) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = from.t();
      if (!iterator.u()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var maxElem = iterator.v();
      if (!iterator.u()) {
        tmp$ret$0 = maxElem;
        break $l$block_0;
      }
      var maxValue = length(maxElem);
      do {
        var e = iterator.v();
        var v = length(e);
        if (compareTo(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.u());
      tmp$ret$0 = maxElem;
    }
    var tmp0_safe_receiver = tmp$ret$0;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = length(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      throw NoSuchElementException$NoSuchElementException_init_$Create$('Unable to build char tree from an empty list');
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var maxLen = tmp_0;
    var tmp$ret$2;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp_1;
      if (isInterface(from, Collection)) {
        tmp_1 = from.r();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$2 = false;
        break $l$block_2;
      }
      var _iterator__ex2g4s = from.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (length(element) === 0) {
          tmp$ret$2 = true;
          break $l$block_2;
        }
      }
      tmp$ret$2 = false;
    }
    if (tmp$ret$2)
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('There should be no empty entries');
    var root = ArrayList$ArrayList_init_$Create$();
    AsciiCharTree$Companion$build(this, root, from, maxLen, 0, length, charAt);
    root.p5();
    return new AsciiCharTree(new AsciiCharTree$Node(Char$__init__impl__fq95zl(0), emptyList(), root));
  };
  function AsciiCharTree(root) {
    this.s31_1 = root;
  }
  function CharArrayBuilder$getImpl($this, index) {
    return CharArrayBuilder$bufferForIndex($this, index)[index % ensureNotNull($this.t2w_1).length | 0];
  }
  function CharArrayBuilder$copy($this, startIndex, endIndex) {
    if (startIndex === endIndex)
      return '';
    var builder = StringBuilder$StringBuilder_init_$Create$_0(endIndex - startIndex | 0);
    var buffer;
    var base = startIndex - (startIndex % 2048 | 0) | 0;
    while (base < endIndex) {
      buffer = CharArrayBuilder$bufferForIndex($this, base);
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = startIndex - base | 0;
      var innerStartIndex = Math.max(0, b);
      // Inline function 'kotlin.comparisons.minOf' call
      var a = endIndex - base | 0;
      var innerEndIndex = Math.min(a, 2048);
      var inductionVariable = innerStartIndex;
      if (inductionVariable < innerEndIndex)
        do {
          var innerIndex = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          builder.s(buffer[innerIndex]);
        }
         while (inductionVariable < innerEndIndex);
      base = base + 2048 | 0;
    }
    return builder;
  }
  function CharArrayBuilder$SubSequenceImpl($outer, start, end) {
    this.w31_1 = $outer;
    this.t31_1 = start;
    this.u31_1 = end;
    this.v31_1 = null;
  }
  protoOf(CharArrayBuilder$SubSequenceImpl).a = function () {
    return this.u31_1 - this.t31_1 | 0;
  };
  protoOf(CharArrayBuilder$SubSequenceImpl).b = function (index) {
    var withOffset = index + this.t31_1 | 0;
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'index is negative: ' + index;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(withOffset < this.u31_1)) {
      var message_0 = 'index (' + index + ') should be less than length (' + this.a() + ')';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    return CharArrayBuilder$getImpl(this.w31_1, withOffset);
  };
  protoOf(CharArrayBuilder$SubSequenceImpl).c = function (startIndex, endIndex) {
    // Inline function 'kotlin.require' call
    if (!(startIndex >= 0)) {
      var message = 'start is negative: ' + startIndex;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(startIndex <= endIndex)) {
      var message_0 = 'start (' + startIndex + ') should be less or equal to end (' + endIndex + ')';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!(endIndex <= (this.u31_1 - this.t31_1 | 0))) {
      var message_1 = 'end should be less than length (' + this.a() + ')';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
    }
    if (startIndex === endIndex)
      return '';
    return new CharArrayBuilder$SubSequenceImpl(this.w31_1, this.t31_1 + startIndex | 0, this.t31_1 + endIndex | 0);
  };
  protoOf(CharArrayBuilder$SubSequenceImpl).toString = function () {
    var tmp0_elvis_lhs = this.v31_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = toString(CharArrayBuilder$copy(this.w31_1, this.t31_1, this.u31_1));
      this.v31_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(CharArrayBuilder$SubSequenceImpl).equals = function (other) {
    if (!(!(other == null) && isCharSequence(other)))
      return false;
    if (!(charSequenceLength(other) === this.a()))
      return false;
    return CharArrayBuilder$rangeEqualsImpl(this.w31_1, this.t31_1, other, 0, this.a());
  };
  protoOf(CharArrayBuilder$SubSequenceImpl).hashCode = function () {
    var tmp0_safe_receiver = this.v31_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? CharArrayBuilder$hashCodeImpl(this.w31_1, this.t31_1, this.u31_1) : tmp1_elvis_lhs;
  };
  function CharArrayBuilder$bufferForIndex($this, index) {
    var list = $this.s2w_1;
    if (list == null) {
      if (index >= 2048) {
        CharArrayBuilder$throwSingleBuffer($this, index);
      }
      var tmp0_elvis_lhs = $this.t2w_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        CharArrayBuilder$throwSingleBuffer($this, index);
      } else {
        tmp = tmp0_elvis_lhs;
      }
      return tmp;
    }
    return list.h1(index / ensureNotNull($this.t2w_1).length | 0);
  }
  function CharArrayBuilder$throwSingleBuffer($this, index) {
    if ($this.v2w_1)
      throw IllegalStateException$IllegalStateException_init_$Create$('Buffer is already released');
    throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('' + index + ' is not in range [0; ' + CharArrayBuilder$currentPosition($this) + ')');
  }
  function CharArrayBuilder$nonFullBuffer($this) {
    return $this.w2w_1 === 0 ? CharArrayBuilder$appendNewArray($this) : ensureNotNull($this.t2w_1);
  }
  function CharArrayBuilder$appendNewArray($this) {
    var newBuffer = $this.r2w_1.b28();
    var existing = $this.t2w_1;
    $this.t2w_1 = newBuffer;
    $this.w2w_1 = newBuffer.length;
    $this.v2w_1 = false;
    if (!(existing == null)) {
      var tmp0_elvis_lhs = $this.s2w_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        // Inline function 'kotlin.also' call
        var this_0 = ArrayList$ArrayList_init_$Create$();
        $this.s2w_1 = this_0;
        this_0.c1(existing);
        tmp = this_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var list = tmp;
      list.c1(newBuffer);
    }
    return newBuffer;
  }
  function CharArrayBuilder$rangeEqualsImpl($this, start, other, otherStart, length) {
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(CharArrayBuilder$getImpl($this, start + i | 0) === charSequenceGet(other, otherStart + i | 0)))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function CharArrayBuilder$hashCodeImpl($this, start, end) {
    var hc = 0;
    var inductionVariable = start;
    if (inductionVariable < end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = imul(31, hc);
        // Inline function 'kotlin.code' call
        var this_0 = CharArrayBuilder$getImpl($this, i);
        hc = tmp + Char$toInt_impl_972ymf(this_0) | 0;
      }
       while (inductionVariable < end);
    return hc;
  }
  function CharArrayBuilder$currentPosition($this) {
    return ensureNotNull($this.t2w_1).length - $this.w2w_1 | 0;
  }
  function CharArrayBuilder(pool) {
    pool = pool === VOID ? get_CharArrayPool() : pool;
    this.r2w_1 = pool;
    this.s2w_1 = null;
    this.t2w_1 = null;
    this.u2w_1 = null;
    this.v2w_1 = false;
    this.w2w_1 = 0;
    this.x2w_1 = 0;
  }
  protoOf(CharArrayBuilder).a = function () {
    return this.x2w_1;
  };
  protoOf(CharArrayBuilder).b = function (index) {
    // Inline function 'kotlin.require' call
    if (!(index >= 0)) {
      var message = 'index is negative: ' + index;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(index < this.x2w_1)) {
      var message_0 = 'index ' + index + ' is not in range [0, ' + this.x2w_1 + ')';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    return CharArrayBuilder$getImpl(this, index);
  };
  protoOf(CharArrayBuilder).c = function (startIndex, endIndex) {
    // Inline function 'kotlin.require' call
    if (!(startIndex <= endIndex)) {
      var message = 'startIndex (' + startIndex + ') should be less or equal to endIndex (' + endIndex + ')';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(startIndex >= 0)) {
      var message_0 = 'startIndex is negative: ' + startIndex;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!(endIndex <= this.x2w_1)) {
      var message_1 = 'endIndex (' + endIndex + ') is greater than length (' + this.x2w_1 + ')';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
    }
    return new CharArrayBuilder$SubSequenceImpl(this, startIndex, endIndex);
  };
  protoOf(CharArrayBuilder).toString = function () {
    var tmp0_elvis_lhs = this.u2w_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = toString(CharArrayBuilder$copy(this, 0, this.x2w_1));
      this.u2w_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(CharArrayBuilder).equals = function (other) {
    if (!(!(other == null) && isCharSequence(other)))
      return false;
    if (!(this.x2w_1 === charSequenceLength(other)))
      return false;
    return CharArrayBuilder$rangeEqualsImpl(this, 0, other, 0, this.x2w_1);
  };
  protoOf(CharArrayBuilder).hashCode = function () {
    var tmp0_safe_receiver = this.u2w_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? CharArrayBuilder$hashCodeImpl(this, 0, this.x2w_1) : tmp1_elvis_lhs;
  };
  protoOf(CharArrayBuilder).s = function (value) {
    CharArrayBuilder$nonFullBuffer(this)[ensureNotNull(this.t2w_1).length - this.w2w_1 | 0] = value;
    this.u2w_1 = null;
    this.w2w_1 = this.w2w_1 - 1 | 0;
    this.x2w_1 = this.x2w_1 + 1 | 0;
    return this;
  };
  protoOf(CharArrayBuilder).ic = function (value, startIndex, endIndex) {
    if (value == null)
      return this;
    var current = startIndex;
    while (current < endIndex) {
      var buffer = CharArrayBuilder$nonFullBuffer(this);
      var offset = buffer.length - this.w2w_1 | 0;
      var tmp0 = endIndex - current | 0;
      // Inline function 'kotlin.math.min' call
      var b = this.w2w_1;
      var bytesToCopy = Math.min(tmp0, b);
      var inductionVariable = 0;
      if (inductionVariable < bytesToCopy)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          buffer[offset + i | 0] = charSequenceGet(value, current + i | 0);
        }
         while (inductionVariable < bytesToCopy);
      current = current + bytesToCopy | 0;
      this.w2w_1 = this.w2w_1 - bytesToCopy | 0;
    }
    this.u2w_1 = null;
    this.x2w_1 = this.x2w_1 + (endIndex - startIndex | 0) | 0;
    return this;
  };
  protoOf(CharArrayBuilder).b1 = function (value) {
    if (value == null)
      return this;
    return this.ic(value, 0, charSequenceLength(value));
  };
  protoOf(CharArrayBuilder).a2x = function () {
    var list = this.s2w_1;
    if (!(list == null)) {
      this.t2w_1 = null;
      var inductionVariable = 0;
      var last = list.d1();
      if (inductionVariable < last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          this.r2w_1.c28(list.h1(i));
        }
         while (inductionVariable < last);
    } else {
      var tmp0_safe_receiver = this.t2w_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        this.r2w_1.c28(tmp0_safe_receiver);
      }
      this.t2w_1 = null;
    }
    this.v2w_1 = true;
    this.s2w_1 = null;
    this.u2w_1 = null;
    this.x2w_1 = 0;
    this.w2w_1 = 0;
  };
  function get_CharArrayPool() {
    _init_properties_CharArrayPool_kt__u4nq0d();
    return CharArrayPool;
  }
  var CharArrayPool;
  function CharArrayPool$1() {
    NoPoolImpl.call(this);
  }
  protoOf(CharArrayPool$1).b28 = function () {
    return charArray(2048);
  };
  function CharArrayPool$2() {
    DefaultPool.call(this, 4096);
  }
  protoOf(CharArrayPool$2).u27 = function () {
    return charArray(2048);
  };
  var properties_initialized_CharArrayPool_kt_aq0u0f;
  function _init_properties_CharArrayPool_kt__u4nq0d() {
    var state = properties_initialized_CharArrayPool_kt_aq0u0f;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CharArrayPool_kt_aq0u0f = 0;
    try {
      var tmp;
      if (isPoolingDisabled()) {
        tmp = new CharArrayPool$1();
      } else {
        tmp = new CharArrayPool$2();
      }
      CharArrayPool = tmp;
    } catch ($p) {
      var reason = $p;
      properties_initialized_CharArrayPool_kt_aq0u0f = 2;
      staticInitializationFailure(reason);
    }
  }
  var DefaultHttpMethods;
  var HexTable;
  var HexLetterTable;
  function hashCodeLowerCase(_this__u8e3s4, start, end) {
    start = start === VOID ? 0 : start;
    end = end === VOID ? charSequenceLength(_this__u8e3s4) : end;
    _init_properties_Chars_kt__d3i39x();
    var hashCode = 0;
    var inductionVariable = start;
    if (inductionVariable < end)
      do {
        var pos = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(_this__u8e3s4, pos);
        // Inline function 'io.ktor.http.cio.internals.toLowerCase' call
        var this_1 = Char$toInt_impl_972ymf(this_0);
        var tmp;
        // Inline function 'kotlin.code' call
        var this_2 = Char$__init__impl__fq95zl(65);
        var containsLower = Char$toInt_impl_972ymf(this_2);
        var tmp_0;
        // Inline function 'kotlin.code' call
        var this_3 = Char$__init__impl__fq95zl(90);
        if (this_1 <= Char$toInt_impl_972ymf(this_3)) {
          tmp_0 = containsLower <= this_1;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          // Inline function 'kotlin.code' call
          var this_4 = Char$__init__impl__fq95zl(97);
          var tmp_1 = Char$toInt_impl_972ymf(this_4);
          // Inline function 'kotlin.code' call
          var this_5 = Char$__init__impl__fq95zl(65);
          tmp = tmp_1 + (this_1 - Char$toInt_impl_972ymf(this_5) | 0) | 0;
        } else {
          tmp = this_1;
        }
        var v = tmp;
        hashCode = imul(31, hashCode) + v | 0;
      }
       while (inductionVariable < end);
    return hashCode;
  }
  function equalsLowerCase(_this__u8e3s4, start, end, other) {
    start = start === VOID ? 0 : start;
    end = end === VOID ? charSequenceLength(_this__u8e3s4) : end;
    _init_properties_Chars_kt__d3i39x();
    if (!((end - start | 0) === charSequenceLength(other)))
      return false;
    var inductionVariable = start;
    if (inductionVariable < end)
      do {
        var pos = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(_this__u8e3s4, pos);
        // Inline function 'io.ktor.http.cio.internals.toLowerCase' call
        var this_1 = Char$toInt_impl_972ymf(this_0);
        var tmp;
        // Inline function 'kotlin.code' call
        var this_2 = Char$__init__impl__fq95zl(65);
        var containsLower = Char$toInt_impl_972ymf(this_2);
        var tmp_0;
        // Inline function 'kotlin.code' call
        var this_3 = Char$__init__impl__fq95zl(90);
        if (this_1 <= Char$toInt_impl_972ymf(this_3)) {
          tmp_0 = containsLower <= this_1;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          // Inline function 'kotlin.code' call
          var this_4 = Char$__init__impl__fq95zl(97);
          var tmp_1 = Char$toInt_impl_972ymf(this_4);
          // Inline function 'kotlin.code' call
          var this_5 = Char$__init__impl__fq95zl(65);
          tmp = tmp_1 + (this_1 - Char$toInt_impl_972ymf(this_5) | 0) | 0;
        } else {
          tmp = this_1;
        }
        var tmp_2 = tmp;
        // Inline function 'kotlin.code' call
        var this_6 = charSequenceGet(other, pos - start | 0);
        // Inline function 'io.ktor.http.cio.internals.toLowerCase' call
        var this_7 = Char$toInt_impl_972ymf(this_6);
        var tmp_3;
        // Inline function 'kotlin.code' call
        var this_8 = Char$__init__impl__fq95zl(65);
        var containsLower_0 = Char$toInt_impl_972ymf(this_8);
        var tmp_4;
        // Inline function 'kotlin.code' call
        var this_9 = Char$__init__impl__fq95zl(90);
        if (this_7 <= Char$toInt_impl_972ymf(this_9)) {
          tmp_4 = containsLower_0 <= this_7;
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          // Inline function 'kotlin.code' call
          var this_10 = Char$__init__impl__fq95zl(97);
          var tmp_5 = Char$toInt_impl_972ymf(this_10);
          // Inline function 'kotlin.code' call
          var this_11 = Char$__init__impl__fq95zl(65);
          tmp_3 = tmp_5 + (this_7 - Char$toInt_impl_972ymf(this_11) | 0) | 0;
        } else {
          tmp_3 = this_7;
        }
        if (!(tmp_2 === tmp_3))
          return false;
      }
       while (inductionVariable < end);
    return true;
  }
  function parseDecLong(_this__u8e3s4) {
    _init_properties_Chars_kt__d3i39x();
    var length = charSequenceLength(_this__u8e3s4);
    if (length > 19) {
      numberFormatException(_this__u8e3s4);
    }
    if (length === 19)
      return parseDecLongWithCheck(_this__u8e3s4);
    var result = new Long(0, 0);
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(_this__u8e3s4, i);
        var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
        var digit = subtract(fromInt(tmp$ret$0), new Long(48, 0));
        if (compare(digit, new Long(0, 0)) < 0 || compare(digit, new Long(9, 0)) > 0) {
          numberFormatException_0(_this__u8e3s4, i);
        }
        result = add(add(shiftLeft(result, 3), shiftLeft(result, 1)), digit);
      }
       while (inductionVariable < length);
    return result;
  }
  function numberFormatException(cs) {
    _init_properties_Chars_kt__d3i39x();
    throw NumberFormatException$NumberFormatException_init_$Create$('Invalid number ' + toString(cs) + ': too large for Long type');
  }
  function parseDecLongWithCheck(_this__u8e3s4) {
    _init_properties_Chars_kt__d3i39x();
    var result = new Long(0, 0);
    var inductionVariable = 0;
    var last = charSequenceLength(_this__u8e3s4) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(_this__u8e3s4, i);
        var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
        var digit = subtract(fromInt(tmp$ret$0), new Long(48, 0));
        if (compare(digit, new Long(0, 0)) < 0 || compare(digit, new Long(9, 0)) > 0) {
          numberFormatException_0(_this__u8e3s4, i);
        }
        result = add(add(shiftLeft(result, 3), shiftLeft(result, 1)), digit);
        if (compare(result, new Long(0, 0)) < 0) {
          numberFormatException(_this__u8e3s4);
        }
      }
       while (inductionVariable <= last);
    return result;
  }
  function numberFormatException_0(cs, idx) {
    _init_properties_Chars_kt__d3i39x();
    throw NumberFormatException$NumberFormatException_init_$Create$('Invalid number: ' + toString(cs) + ', wrong digit: ' + toString_1(charSequenceGet(cs, idx)) + ' at position ' + idx);
  }
  function DefaultHttpMethods$lambda(it) {
    _init_properties_Chars_kt__d3i39x();
    return it.m2o_1.length;
  }
  function DefaultHttpMethods$lambda_0(m, idx) {
    _init_properties_Chars_kt__d3i39x();
    return new Char(charCodeAt(m.m2o_1, idx));
  }
  var properties_initialized_Chars_kt_phjfhp;
  function _init_properties_Chars_kt__d3i39x() {
    var state = properties_initialized_Chars_kt_phjfhp;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Chars_kt_phjfhp = 0;
    try {
      var tmp = HttpMethod$Companion$getInstance().l2o_1;
      var tmp_0 = DefaultHttpMethods$lambda;
      DefaultHttpMethods = AsciiCharTree$Companion$instance.r31(tmp, tmp_0, DefaultHttpMethods$lambda_0);
      // Inline function 'kotlin.collections.map' call
      var this_0 = numberRangeToNumber(0, 255);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.q1_1;
      var last = this_0.r1_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var v = item;
          var tmp_1;
          if (48 <= v ? v <= 57 : false) {
            tmp_1 = subtract(numberToLong(v), new Long(48, 0));
          } else {
            var tmp_2;
            var tmp_3 = fromInt(v);
            // Inline function 'kotlin.code' call
            var this_1 = Char$__init__impl__fq95zl(97);
            var tmp$ret$3 = Char$toInt_impl_972ymf(this_1);
            if (compare(tmp_3, fromInt(tmp$ret$3)) >= 0) {
              var tmp_4 = fromInt(v);
              // Inline function 'kotlin.code' call
              var this_2 = Char$__init__impl__fq95zl(102);
              var tmp$ret$4 = Char$toInt_impl_972ymf(this_2);
              tmp_2 = compare(tmp_4, fromInt(tmp$ret$4)) <= 0;
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              // Inline function 'kotlin.code' call
              var this_3 = Char$__init__impl__fq95zl(97);
              var tmp$ret$5 = Char$toInt_impl_972ymf(this_3);
              // Inline function 'kotlin.Long.plus' call
              var this_4 = subtract(numberToLong(v), fromInt(tmp$ret$5));
              tmp_1 = add(this_4, fromInt(10));
            } else {
              var tmp_5;
              var tmp_6 = fromInt(v);
              // Inline function 'kotlin.code' call
              var this_5 = Char$__init__impl__fq95zl(65);
              var tmp$ret$7 = Char$toInt_impl_972ymf(this_5);
              if (compare(tmp_6, fromInt(tmp$ret$7)) >= 0) {
                var tmp_7 = fromInt(v);
                // Inline function 'kotlin.code' call
                var this_6 = Char$__init__impl__fq95zl(70);
                var tmp$ret$8 = Char$toInt_impl_972ymf(this_6);
                tmp_5 = compare(tmp_7, fromInt(tmp$ret$8)) <= 0;
              } else {
                tmp_5 = false;
              }
              if (tmp_5) {
                // Inline function 'kotlin.code' call
                var this_7 = Char$__init__impl__fq95zl(65);
                var tmp$ret$9 = Char$toInt_impl_972ymf(this_7);
                // Inline function 'kotlin.Long.plus' call
                var this_8 = subtract(numberToLong(v), fromInt(tmp$ret$9));
                tmp_1 = add(this_8, fromInt(10));
              } else {
                tmp_1 = new Long(-1, -1);
              }
            }
          }
          var tmp$ret$2 = tmp_1;
          destination.c1(tmp$ret$2);
        }
         while (!(item === last));
      HexTable = toLongArray(destination);
      // Inline function 'kotlin.collections.map' call
      var this_9 = numberRangeToNumber(0, 15);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_9, 10));
      var inductionVariable_0 = this_9.q1_1;
      var last_0 = this_9.r1_1;
      if (inductionVariable_0 <= last_0)
        do {
          var item_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var it = item_0;
          var tmp_8;
          if (it < 10) {
            tmp_8 = toByte(48 + it | 0);
          } else {
            // Inline function 'kotlin.code' call
            var this_10 = Char$minus_impl_uffpsb(Char$plus_impl_g1l7lx(Char$__init__impl__fq95zl(97), it), 10);
            var tmp$ret$3_0 = Char$toInt_impl_972ymf(this_10);
            tmp_8 = toByte(tmp$ret$3_0);
          }
          var tmp$ret$2_0 = tmp_8;
          destination_0.c1(tmp$ret$2_0);
        }
         while (!(item_0 === last_0));
      HexLetterTable = toByteArray_0(destination_0);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Chars_kt_phjfhp = 2;
      staticInitializationFailure(reason);
    }
  }
  function UnsupportedMediaTypeExceptionCIO(message) {
    IOException$IOException_init_$Init$(message, this);
    captureStack(this, UnsupportedMediaTypeExceptionCIO);
  }
  function MutableRange(start, end) {
    this.m2y_1 = start;
    this.n2y_1 = end;
  }
  protoOf(MutableRange).toString = function () {
    return 'MutableRange(start=' + this.m2y_1 + ', end=' + this.n2y_1 + ')';
  };
  function skipSpacesAndHorizontalTabs(text, start, end) {
    var index = start;
    $l$loop: while (index < end) {
      var ch = text.b(index);
      if (!isWhitespace(ch) && !(ch === Char$__init__impl__fq95zl(9)))
        break $l$loop;
      index = index + 1 | 0;
    }
    return index;
  }
  function isPoolingDisabled() {
    return false;
  }
  //region block: init
  properties_initialized_ChunkedTransferEncoding_kt_x17w8q = 1;
  properties_initialized_HttpHeadersMap_kt_kotj4w = 1;
  properties_initialized_HttpParser_kt_uedryv = 1;
  properties_initialized_Multipart_kt_wu0sh0 = 1;
  AsciiCharTree$Companion$instance = new AsciiCharTree$Companion();
  properties_initialized_CharArrayPool_kt_aq0u0f = 1;
  properties_initialized_Chars_kt_phjfhp = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = CIOMultipartDataBase;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-http-cio.js.map
