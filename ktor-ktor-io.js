(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './kotlinx-io-kotlinx-io-core.js', './kotlinx-atomicfu.js', './kotlinx-io-kotlinx-io-bytestring.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./kotlinx-atomicfu.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'ktor-ktor-io'.");
    }
    globalThis['ktor-ktor-io'] = factory(typeof globalThis['ktor-ktor-io'] === 'undefined' ? {} : globalThis['ktor-ktor-io'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlinx-atomicfu'], globalThis['kotlinx-io-kotlinx-io-bytestring']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_org_jetbrains_kotlinx_atomicfu, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var Result$Companion$instance = kotlin_kotlin.$_$.p2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.o;
  var protoOf = kotlin_kotlin.$_$.sb;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var VOID = kotlin_kotlin.$_$.c;
  var toString = kotlin_kotlin.$_$.sg;
  var hashCode = kotlin_kotlin.$_$.sa;
  var equals = kotlin_kotlin.$_$.na;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var createFailure = kotlin_kotlin.$_$.hg;
  var Result = kotlin_kotlin.$_$.of;
  var initMetadataForInterface = kotlin_kotlin.$_$.xa;
  var toString_0 = kotlin_kotlin.$_$.ne;
  var newThrowable = kotlin_kotlin.$_$.ob;
  var stackTraceToString = kotlin_kotlin.$_$.rg;
  var isInterface = kotlin_kotlin.$_$.ib;
  var FunctionAdapter = kotlin_kotlin.$_$.aa;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var CoroutineImpl = kotlin_kotlin.$_$.y8;
  var fromInt = kotlin_kotlin.$_$.o9;
  var compare = kotlin_kotlin.$_$.i9;
  var numberToLong = kotlin_kotlin.$_$.u9;
  var add = kotlin_kotlin.$_$.f9;
  var intercepted = kotlin_kotlin.$_$.j8;
  var CancellableContinuationImpl = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.a1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.pg;
  var returnIfSuspended = kotlin_kotlin.$_$.w2;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.g8;
  var Long = kotlin_kotlin.$_$.lf;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.va;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.q3;
  var CancellationException = kotlin_kotlin.$_$.f8;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e1;
  var convertToInt = kotlin_kotlin.$_$.k9;
  var toString_1 = kotlin_kotlin.$_$.wb;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.j4;
  var IllegalStateException = kotlin_kotlin.$_$.kf;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.k4;
  var captureStack = kotlin_kotlin.$_$.da;
  var IOException$IOException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.c;
  var decodeToString = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.d;
  var replace = kotlin_kotlin.$_$.rd;
  var indexOf = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.i;
  var THROW_CCE = kotlin_kotlin.$_$.qf;
  var equalsLong = kotlin_kotlin.$_$.n9;
  var get_ONE = kotlin_kotlin.$_$.e9;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var EOFException$EOFException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.a;
  var readString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.n;
  var subtract = kotlin_kotlin.$_$.y9;
  var readByteString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.l;
  var readString_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.o;
  var constructCallableReference = kotlin_kotlin.$_$.la;
  var EmptyCoroutineContext$getInstance = kotlin_kotlin.$_$.z1;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var startCoroutineCancellable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.z;
  var Continuation = kotlin_kotlin.$_$.s8;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var get_job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r1;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.q1;
  var initMetadataForLambda = kotlin_kotlin.$_$.ya;
  var KFunctionImpl = kotlin_kotlin.$_$.hc;
  var initMetadataForFunctionReference = kotlin_kotlin.$_$.wa;
  var readString_1 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.m;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.d;
  var Enum = kotlin_kotlin.$_$.gf;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.z2;
  var listOf = kotlin_kotlin.$_$.d7;
  var IOException$IOException_init_$Create$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.e;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.t3;
  var charSequenceLength = kotlin_kotlin.$_$.ia;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.j;
  var encodeToByteArray = kotlin_kotlin.$_$.bd;
  var writeString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.p;
  var AutoCloseable = kotlin_kotlin.$_$.ze;
  var IOException$IOException_init_$Init$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.b;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.g;
  var replace_0 = kotlin_kotlin.$_$.sd;
  var getStringHashCode = kotlin_kotlin.$_$.ra;
  var charSequenceSubSequence = kotlin_kotlin.$_$.ja;
  var readByteArray_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var isCharSequence = kotlin_kotlin.$_$.eb;
  var trim = kotlin_kotlin.$_$.ue;
  var toByte = kotlin_kotlin.$_$.ub;
  var decodeToString_0 = kotlin_kotlin.$_$.zc;
  var setOf = kotlin_kotlin.$_$.o7;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var charSequenceGet = kotlin_kotlin.$_$.ha;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.m;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(ByteChannel$Slot$Companion);
  initMetadataForInterface(ByteChannel$Slot, 'Slot');
  initMetadataForObject(ByteChannel$Slot$Empty, 'Empty', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Closed, 'Closed', VOID, VOID, [ByteChannel$Slot]);
  function resume() {
    return this.l1v().b9(ByteChannel$Slot$Companion$getInstance().i1v_1);
  }
  function resume_0(throwable) {
    var tmp = this.l1v();
    var tmp_0;
    if (throwable == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(throwable));
      tmp_0 = new Result(tmp$ret$0);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp.b9(tmp1_elvis_lhs == null ? ByteChannel$Slot$Companion$getInstance().i1v_1 : tmp1_elvis_lhs.tn_1);
  }
  initMetadataForInterface(ByteChannel$Slot$Task, 'Task', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Read, 'Read', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$Slot$Write, 'Write', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForCoroutine(ByteChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushAndCloseCOROUTINE$, CoroutineImpl);
  function awaitContent$default(min, $completion, $super) {
    min = min === VOID ? 1 : min;
    return $super === VOID ? this.u1x(min, $completion) : $super.u1x.call(this, min, $completion);
  }
  initMetadataForInterface(ByteReadChannel_1, 'ByteReadChannel', VOID, VOID, VOID, [1]);
  function get_autoFlush() {
    return false;
  }
  initMetadataForInterface(ByteWriteChannel, 'ByteWriteChannel', VOID, VOID, VOID, [0]);
  initMetadataForClass(ByteChannel, 'ByteChannel', ByteChannel, VOID, [ByteReadChannel_1, ByteWriteChannel], [1, 0]);
  initMetadataForClass(ConcurrentIOException, 'ConcurrentIOException', VOID, IllegalStateException);
  initMetadataForCoroutine(ByteChannelScanner$$findNextCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$checkFullMatchCOROUTINE$, CoroutineImpl);
  initMetadataForClass(ByteChannelScanner, 'ByteChannelScanner', VOID, VOID, VOID, [1, 0]);
  initMetadataForClass(ByteReadChannel$Companion$Empty$1, VOID, VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForCompanion(ByteReadChannel$Companion);
  initMetadataForCoroutine($readBufferCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($toByteArrayCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($discardCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$_0, CoroutineImpl);
  initMetadataForCoroutine($readAvailableCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($skipIfFoundCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($readPacketCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($peekCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineTo$discardCrlfOrCrCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($flushIfNeededCOROUTINE$, CoroutineImpl);
  initMetadataForClass(WriterJob, 'WriterJob');
  initMetadataForClass(WriterScope, 'WriterScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(NO_CALLBACK$1, VOID, VOID, VOID, [Continuation]);
  initMetadataForLambda(writer$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForFunctionReference(ByteWriteChannel$flushAndClose$ref_0, KFunctionImpl, VOID, [0]);
  initMetadataForCoroutine($writePacketCOROUTINE$, CoroutineImpl);
  initMetadataForCompanion(CloseToken$Companion);
  initMetadataForClass(CloseToken, 'CloseToken');
  initMetadataForCoroutine(CountedByteReadChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForClass(CountedByteReadChannel, 'CountedByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(ClosedByteChannelException, 'ClosedByteChannelException', ClosedByteChannelException, IOException);
  initMetadataForClass(ClosedReadChannelException, 'ClosedReadChannelException', ClosedReadChannelException, ClosedByteChannelException);
  initMetadataForClass(ClosedWriteChannelException, 'ClosedWriteChannelException', ClosedWriteChannelException, ClosedByteChannelException);
  initMetadataForClass(LineEnding, 'LineEnding', VOID, Enum);
  initMetadataForCompanion(LineEndingMode$Companion);
  initMetadataForClass(LineEndingMode, 'LineEndingMode');
  initMetadataForClass(SourceByteReadChannel, 'SourceByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(MalformedInputException, 'MalformedInputException', VOID, IOException);
  initMetadataForClass(TooLongLineException, 'TooLongLineException', VOID, MalformedInputException);
  function close() {
    this.y1d();
  }
  initMetadataForInterface(ObjectPool, 'ObjectPool', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(DefaultPool, 'DefaultPool', VOID, VOID, [ObjectPool]);
  initMetadataForClass(ByteArrayPool$1, VOID, VOID, DefaultPool);
  initMetadataForClass(NoPoolImpl, 'NoPoolImpl', VOID, VOID, [ObjectPool]);
  initMetadataForCompanion(Charset$Companion);
  initMetadataForClass(Charset, 'Charset');
  initMetadataForObject(Charsets, 'Charsets');
  initMetadataForClass(CharsetDecoder, 'CharsetDecoder');
  initMetadataForClass(CharsetEncoder, 'CharsetEncoder');
  initMetadataForClass(CharsetImpl, 'CharsetImpl', VOID, Charset);
  initMetadataForClass(CharsetEncoderImpl, 'CharsetEncoderImpl', VOID, CharsetEncoder);
  initMetadataForClass(CharsetDecoderImpl, 'CharsetDecoderImpl', VOID, CharsetDecoder);
  initMetadataForClass(toKtor$1);
  initMetadataForClass(TextDecoderFallback, 'TextDecoderFallback');
  //endregion
  var ByteChannel$Slot$Companion$instance;
  function ByteChannel$Slot$Companion$getInstance() {
    ByteChannel$Slot$static_init();
    return ByteChannel$Slot$Companion$instance;
  }
  var ByteChannel$Slot$Empty$instance;
  var ByteChannel$Slot$static_init_state;
  function ByteChannel$Slot$static_init() {
    var state = ByteChannel$Slot$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteChannel$Slot);
    }
    ByteChannel$Slot$static_init_state = 0;
    try {
      if (ByteChannel$Slot$Companion$instance == null)
        new ByteChannel$Slot$Companion();
    } catch ($p) {
      var reason = $p;
      ByteChannel$Slot$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteChannel$Slot$Companion() {
    ByteChannel$Slot$Companion$instance = this;
    this.h1v_1 = new ByteChannel$Slot$Closed(null);
    // Inline function 'kotlin.Result$Companion.success' call
    this.i1v_1 = Result$__init__impl__6qmjmw(Unit$instance);
  }
  function ByteChannel$Slot$Empty() {
  }
  protoOf(ByteChannel$Slot$Empty).toString = function () {
    return 'Empty';
  };
  protoOf(ByteChannel$Slot$Empty).hashCode = function () {
    return -231472095;
  };
  protoOf(ByteChannel$Slot$Empty).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Empty))
      return false;
    return true;
  };
  function ByteChannel$Slot$Closed(cause) {
    this.j1v_1 = cause;
  }
  protoOf(ByteChannel$Slot$Closed).toString = function () {
    return 'Closed(' + 'cause=' + toString(this.j1v_1) + ')';
  };
  protoOf(ByteChannel$Slot$Closed).hashCode = function () {
    return this.j1v_1 == null ? 0 : hashCode(this.j1v_1);
  };
  protoOf(ByteChannel$Slot$Closed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Closed))
      return false;
    if (!equals(this.j1v_1, other.j1v_1))
      return false;
    return true;
  };
  function ByteChannel$Slot$Task() {
  }
  function ByteChannel$Slot$Read(continuation) {
    this.p1v_1 = continuation;
    this.q1v_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('ReadTask 0x' + toString_0(hashCode(this.p1v_1), 16));
      stackTraceToString(this_0);
      this.q1v_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Read).l1v = function () {
    return this.p1v_1;
  };
  protoOf(ByteChannel$Slot$Read).k1v = function () {
    return this.q1v_1;
  };
  protoOf(ByteChannel$Slot$Read).m1v = function () {
    return 'read';
  };
  function ByteChannel$Slot$Write(continuation) {
    this.r1v_1 = continuation;
    this.s1v_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('WriteTask 0x' + toString_0(hashCode(this.r1v_1), 16));
      stackTraceToString(this_0);
      this.s1v_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Write).l1v = function () {
    return this.r1v_1;
  };
  protoOf(ByteChannel$Slot$Write).k1v = function () {
    return this.s1v_1;
  };
  protoOf(ByteChannel$Slot$Write).m1v = function () {
    return 'write';
  };
  function ByteChannel$rethrowCloseCauseIfNeeded($this) {
    var tmp0_safe_receiver = $this.c1w();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function ByteChannel$moveFlushToReadBuffer($this) {
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    $this.w1v_1;
    $this.u1v_1.f18($this.y1v_1);
    $this.v1v_1 = 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = $this.x1v_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Write) {
      tmp = $this.x1v_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.n1v();
    }
  }
  function ByteChannel$closeSlot($this, cause) {
    var closeContinuation = !(cause == null) ? new ByteChannel$Slot$Closed(cause) : ByteChannel$Slot$Companion$getInstance().h1v_1;
    var continuation = $this.x1v_1.atomicfu$getAndSet(closeContinuation);
    if (isInterface(continuation, ByteChannel$Slot$Task)) {
      continuation.o1v(cause);
    }
    var tmp0_safe_receiver = $this.b1w_1.atomicfu$getAndSet(null);
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(cause);
  }
  function ByteChannel$Slot() {
  }
  function ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.d1w_1 = function_0;
  }
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).y1d = function () {
    return this.d1w_1();
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).l3 = function () {
    return this.d1w_1;
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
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
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.l3());
  };
  function ByteChannel$ByteChannel$invokeOnClose$lambda() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_0() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_1(this$0, $handler) {
    return function () {
      this$0.b1w_1.atomicfu$compareAndSet($handler, null);
      return Unit$instance;
    };
  }
  function ByteChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m1w_1 = _this__u8e3s4;
    this.n1w_1 = min;
  }
  protoOf(ByteChannel$$awaitContentCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.m1w_1);
            if (compare(this.m1w_1.y1v_1.d1(), fromInt(this.n1w_1)) >= 0)
              return true;
            this.o1w_1 = this.m1w_1;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!(compare(add(numberToLong(this.m1w_1.v1v_1), this.m1w_1.y1v_1.d1()), fromInt(this.n1w_1)) < 0 && this.m1w_1.a1w_1.kotlinx$atomicfu$value == null)) {
              this.q8_1 = 3;
              continue $sm;
            }

            this.q8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.b1f();
            var tmp0 = this.o1w_1;
            var tmp2 = new ByteChannel$Slot$Read(cancellable);
            l$ret$1: do {
              var previous = tmp0.x1v_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.x1v_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.n1v();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Read) {
                previous.o1v(new ConcurrentIOException(tmp2.m1v(), previous.k1v()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.n1v();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.o1v(previous.j1v_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(compare(add(numberToLong(this.m1w_1.v1v_1), this.m1w_1.y1v_1.d1()), fromInt(this.n1w_1)) < 0 && this.m1w_1.a1w_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.x1v_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Read) {
                  tmp_0 = tmp0.x1v_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.n1v();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.j1f(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.q8_1 = 1;
            continue $sm;
          case 3:
            ByteChannel$rethrowCloseCauseIfNeeded(this.m1w_1);
            if (compare(this.m1w_1.y1v_1.d1(), new Long(1048576, 0)) < 0) {
              ByteChannel$moveFlushToReadBuffer(this.m1w_1);
            }

            return compare(this.m1w_1.y1v_1.d1(), fromInt(this.n1w_1)) >= 0;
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
  function ByteChannel$$flushCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x1w_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.x1w_1);
            this.x1w_1.z1w();
            if (this.x1w_1.a1x())
              return Unit$instance;
            this.y1w_1 = this.x1w_1;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!(!this.x1w_1.a1x() && this.x1w_1.a1w_1.kotlinx$atomicfu$value == null)) {
              this.q8_1 = 3;
              continue $sm;
            }

            this.q8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.b1f();
            var tmp0 = this.y1w_1;
            var tmp2 = new ByteChannel$Slot$Write(cancellable);
            l$ret$1: do {
              var previous = tmp0.x1v_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.x1v_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.n1v();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Write) {
                previous.o1v(new ConcurrentIOException(tmp2.m1v(), previous.k1v()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.n1v();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.o1v(previous.j1v_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(!this.x1w_1.a1x() && this.x1w_1.a1w_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.x1v_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Write) {
                  tmp_0 = tmp0.x1v_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.n1v();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.j1f(), this);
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
  function ByteChannel$$flushAndCloseCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j1x_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushAndCloseCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            var this_0 = this.j1x_1;
            this.r8_1 = 2;
            this.l1x_1 = Result$Companion$instance;
            this.q8_1 = 1;
            suspendResult = this_0.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.l1x_1;
            this.k1x_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.r8_1 = 4;
            this.q8_1 = 3;
            continue $sm;
          case 2:
            this.r8_1 = 4;
            if (this.t8_1 instanceof Error) {
              var e = this.t8_1;
              this.k1x_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.q8_1 = 3;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 3:
            this.r8_1 = 4;
            if (!this.j1x_1.a1w_1.atomicfu$compareAndSet(null, get_CLOSED()))
              return Unit$instance;
            ByteChannel$closeSlot(this.j1x_1, null);
            return Unit$instance;
          case 4:
            throw this.t8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.r8_1 === 4) {
          throw e_0;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e_0;
        }
      }
     while (true);
  };
  function ByteChannel(autoFlush) {
    autoFlush = autoFlush === VOID ? false : autoFlush;
    this.t1v_1 = autoFlush;
    this.u1v_1 = new Buffer();
    this.v1v_1 = 0;
    this.w1v_1 = new Object();
    this.x1v_1 = atomic$ref$1(ByteChannel$Slot$Empty$instance);
    this.y1v_1 = new Buffer();
    this.z1v_1 = new Buffer();
    this.a1w_1 = atomic$ref$1(null);
    this.b1w_1 = atomic$ref$1(null);
  }
  protoOf(ByteChannel).n1x = function () {
    return this.t1v_1;
  };
  protoOf(ByteChannel).a1x = function () {
    return this.v1v_1 < 1048576;
  };
  protoOf(ByteChannel).o1x = function () {
    var tmp0_safe_receiver = this.a1w_1.kotlinx$atomicfu$value;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).o1h();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp = new ClosedReadChannelException(p0);
          }
        }
      }
      var tmp0_safe_receiver_0 = tmp;
      if (tmp0_safe_receiver_0 != null) {
        // Inline function 'kotlin.let' call
        throw tmp0_safe_receiver_0;
      }
    }
    if (this.y1v_1.c17()) {
      ByteChannel$moveFlushToReadBuffer(this);
    }
    return this.y1v_1;
  };
  protoOf(ByteChannel).p1x = function () {
    if (this.q1x()) {
      var tmp0_safe_receiver = this.a1w_1.kotlinx$atomicfu$value;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
        var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
        var tmp_0;
        if (tmp0_subject == null) {
          tmp_0 = null;
        } else {
          if (isInterface(tmp0_subject, CopyableThrowable)) {
            tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).o1h();
          } else {
            if (tmp0_subject instanceof CancellationException) {
              tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
            } else {
              var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
              tmp_0 = new ClosedWriteChannelException(p0);
            }
          }
        }
        var tmp0_safe_receiver_0 = tmp_0;
        var tmp_1;
        if (tmp0_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          throw tmp0_safe_receiver_0;
        }
        tmp = tmp_1;
      }
      if (tmp == null)
        throw new ClosedWriteChannelException();
    }
    return this.z1v_1;
  };
  protoOf(ByteChannel).c1w = function () {
    var tmp0_safe_receiver = this.a1w_1.kotlinx$atomicfu$value;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).o1h();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(ByteChannel).q1x = function () {
    return !(this.a1w_1.kotlinx$atomicfu$value == null);
  };
  protoOf(ByteChannel).r1x = function () {
    var tmp;
    var tmp0_safe_receiver = this.a1w_1.kotlinx$atomicfu$value;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t1x()) === true) {
      tmp = true;
    } else {
      tmp = (this.q1x() && this.v1v_1 === 0 && this.y1v_1.c17());
    }
    return tmp;
  };
  protoOf(ByteChannel).u1x = function (min, $completion) {
    return (new ByteChannel$$awaitContentCOROUTINE$(this, min, $completion)).y8();
  };
  protoOf(ByteChannel).m1x = function ($completion) {
    return (new ByteChannel$$flushCOROUTINE$(this, $completion)).y8();
  };
  protoOf(ByteChannel).z1w = function () {
    if (this.z1v_1.c17())
      return Unit$instance;
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    this.w1v_1;
    var count = convertToInt(this.z1v_1.d1());
    this.u1v_1.u18(this.z1v_1);
    this.v1v_1 = this.v1v_1 + count | 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = this.x1v_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Read) {
      tmp = this.x1v_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.n1v();
    }
  };
  protoOf(ByteChannel).g4 = function () {
    this.z1w();
    if (!this.a1w_1.atomicfu$compareAndSet(null, get_CLOSED()))
      return Unit$instance;
    ByteChannel$closeSlot(this, null);
  };
  protoOf(ByteChannel).w1x = function ($completion) {
    return (new ByteChannel$$flushAndCloseCOROUTINE$(this, $completion)).y8();
  };
  protoOf(ByteChannel).x1x = function (cause) {
    if (!(this.a1w_1.kotlinx$atomicfu$value == null))
      return Unit$instance;
    var closedToken = new CloseToken(cause);
    this.a1w_1.atomicfu$compareAndSet(null, closedToken);
    // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
    var tmp0_subject = CloseToken$access$_get_origin__2c8fum(closedToken);
    var tmp;
    if (tmp0_subject == null) {
      tmp = null;
    } else {
      if (isInterface(tmp0_subject, CopyableThrowable)) {
        tmp = CloseToken$access$_get_origin__2c8fum(closedToken).o1h();
      } else {
        if (tmp0_subject instanceof CancellationException) {
          tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(closedToken).message, CloseToken$access$_get_origin__2c8fum(closedToken));
        } else {
          var p0 = CloseToken$access$_get_origin__2c8fum(closedToken);
          tmp = new ClosedByteChannelException(p0);
        }
      }
    }
    var wrappedCause = tmp;
    ByteChannel$closeSlot(this, wrappedCause);
  };
  protoOf(ByteChannel).y1x = function (handler) {
    var existingCause = this.a1w_1.kotlinx$atomicfu$value;
    if (!(existingCause == null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(existingCause);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(existingCause).o1h();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(existingCause).message, CloseToken$access$_get_origin__2c8fum(existingCause));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(existingCause);
            tmp = new ClosedByteChannelException(p0);
          }
        }
      }
      handler(tmp);
      var tmp_0 = ByteChannel$ByteChannel$invokeOnClose$lambda;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    }
    if (!this.b1w_1.atomicfu$compareAndSet(null, handler)) {
      // Inline function 'kotlin.error' call
      var message = 'Only one invokeOnClose handler is supported per channel';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
    var cause = this.a1w_1.kotlinx$atomicfu$value;
    if (!(cause == null) && this.b1w_1.atomicfu$compareAndSet(handler, null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject_0 = CloseToken$access$_get_origin__2c8fum(cause);
      var tmp_1;
      if (tmp0_subject_0 == null) {
        tmp_1 = null;
      } else {
        if (isInterface(tmp0_subject_0, CopyableThrowable)) {
          tmp_1 = CloseToken$access$_get_origin__2c8fum(cause).o1h();
        } else {
          if (tmp0_subject_0 instanceof CancellationException) {
            tmp_1 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(cause).message, CloseToken$access$_get_origin__2c8fum(cause));
          } else {
            var p0_0 = CloseToken$access$_get_origin__2c8fum(cause);
            tmp_1 = new ClosedByteChannelException(p0_0);
          }
        }
      }
      handler(tmp_1);
      var tmp_2 = ByteChannel$ByteChannel$invokeOnClose$lambda_0;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_2);
    }
    var tmp_3 = ByteChannel$ByteChannel$invokeOnClose$lambda_1(this, handler);
    return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_3);
  };
  protoOf(ByteChannel).toString = function () {
    return 'ByteChannel[' + hashCode(this) + ']';
  };
  function ConcurrentIOException(taskName, cause) {
    cause = cause === VOID ? null : cause;
    IllegalStateException$IllegalStateException_init_$Init$('Concurrent ' + taskName + ' attempts', cause, this);
    captureStack(this, ConcurrentIOException);
  }
  function ByteReadChannel(content, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? content.length : length;
    // Inline function 'kotlin.also' call
    var this_0 = new Buffer();
    this_0.l18(content, offset, offset + length | 0);
    var source = this_0;
    return ByteReadChannel_0(source);
  }
  function ByteReadChannel_0(source) {
    return new SourceByteReadChannel(source);
  }
  function ByteChannelScanner$buildPartialMatchTable($this) {
    var table = new Int32Array($this.a1y_1.d1());
    var j = 0;
    var inductionVariable = 1;
    var last = $this.a1y_1.d1();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        while (j > 0 && !($this.a1y_1.h1(i) === $this.a1y_1.h1(j))) {
          j = table[j - 1 | 0];
        }
        if ($this.a1y_1.h1(i) === $this.a1y_1.h1(j)) {
          j = j + 1 | 0;
        }
        table[i] = j;
      }
       while (inductionVariable < last);
    return table;
  }
  function ByteChannelScanner$advanceToNextPotentialMatch($this, $completion) {
    return (new ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$($this, $completion)).y8();
  }
  function ByteChannelScanner$checkFullMatch($this, $completion) {
    return (new ByteChannelScanner$$checkFullMatchCOROUTINE$($this, $completion)).y8();
  }
  function ByteChannelScanner$checkBounds($this, extra) {
    if (compare(add($this.g1y_1, extra), $this.c1y_1) > 0) {
      throw IOException$IOException_init_$Create$('Limit of ' + $this.c1y_1.toString() + ' bytes exceeded ' + ('while searching for "' + ByteChannelScanner$toSingleLineString($this, $this.a1y_1) + '"'));
    }
  }
  function ByteChannelScanner$toSingleLineString($this, $receiver) {
    return replace(decodeToString($receiver), '\n', '\\n');
  }
  function ByteChannelScanner$$findNextCOROUTINE$(_this__u8e3s4, ignoreMissing, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l1z_1 = _this__u8e3s4;
    this.m1z_1 = ignoreMissing;
  }
  protoOf(ByteChannelScanner$$findNextCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 9;
            this.l1z_1.g1y_1 = new Long(0, 0);
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!this.l1z_1.d1y_1.c17()) {
              this.n1z_1 = true;
              this.q8_1 = 3;
              continue $sm;
            } else {
              this.q8_1 = 2;
              suspendResult = this.l1z_1.z1x_1.v1x(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.n1z_1 = suspendResult;
            this.q8_1 = 3;
            continue $sm;
          case 3:
            if (!this.n1z_1) {
              this.q8_1 = 7;
              continue $sm;
            }

            this.q8_1 = 4;
            suspendResult = ByteChannelScanner$advanceToNextPotentialMatch(this.l1z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.q8_1 = 5;
            suspendResult = ByteChannelScanner$checkFullMatch(this.l1z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (suspendResult) {
              return this.l1z_1.g1y_1;
            } else {
              this.q8_1 = 6;
              continue $sm;
            }

          case 6:
            this.q8_1 = 1;
            continue $sm;
          case 7:
            if (!this.m1z_1) {
              throw IOException$IOException_init_$Create$('Expected "' + ByteChannelScanner$toSingleLineString(this.l1z_1, this.l1z_1.a1y_1) + '" but encountered end of input');
            }

            this.l1z_1.g1y_1 = add(this.l1z_1.g1y_1, this.l1z_1.f1y_1.f18(this.l1z_1.b1y_1.p1x()));
            this.q8_1 = 8;
            suspendResult = this.l1z_1.b1y_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            return this.l1z_1.g1y_1;
          case 9:
            throw this.t8_1;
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
  function ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.q1y_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 8;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!this.q1y_1.d1y_1.c17()) {
              this.r1y_1 = true;
              this.q8_1 = 3;
              continue $sm;
            } else {
              this.q8_1 = 2;
              suspendResult = this.q1y_1.z1x_1.v1x(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.r1y_1 = suspendResult;
            this.q8_1 = 3;
            continue $sm;
          case 3:
            if (!this.r1y_1) {
              this.q8_1 = 7;
              continue $sm;
            }

            var nextMatch = indexOf(this.q1y_1.d1y_1, this.q1y_1.a1y_1.h1(0));
            if (equalsLong(nextMatch, new Long(-1, -1))) {
              var tmp_0 = this.q1y_1.d1y_1;
              ByteChannelScanner$checkBounds(this.q1y_1, (tmp_0 instanceof Buffer ? tmp_0 : THROW_CCE()).d1());
              this.q1y_1.g1y_1 = add(this.q1y_1.g1y_1, this.q1y_1.d1y_1.f18(this.q1y_1.b1y_1.p1x()));
              this.q8_1 = 5;
              suspendResult = flushIfNeeded(this.q1y_1.b1y_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              ByteChannelScanner$checkBounds(this.q1y_1, nextMatch);
              var tmp_1 = this.q1y_1;
              var tmp_2 = this.q1y_1.g1y_1;
              var tmp_3 = this.q1y_1.b1y_1.p1x();
              tmp_1.g1y_1 = add(tmp_2, this.q1y_1.d1y_1.c18(tmp_3 instanceof Buffer ? tmp_3 : THROW_CCE(), nextMatch));
              this.q8_1 = 4;
              suspendResult = flushIfNeeded(this.q1y_1.b1y_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 4:
            return Unit$instance;
          case 5:
            this.q8_1 = 6;
            continue $sm;
          case 6:
            this.q8_1 = 1;
            continue $sm;
          case 7:
            return Unit$instance;
          case 8:
            throw this.t8_1;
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
  function ByteChannelScanner$$checkFullMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a1z_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$checkFullMatchCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 8;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!this.a1z_1.d1y_1.c17()) {
              this.c1z_1 = true;
              this.q8_1 = 3;
              continue $sm;
            } else {
              this.q8_1 = 2;
              suspendResult = this.a1z_1.z1x_1.v1x(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.c1z_1 = suspendResult;
            this.q8_1 = 3;
            continue $sm;
          case 3:
            if (!this.c1z_1) {
              this.q8_1 = 7;
              continue $sm;
            }

            this.b1z_1 = this.a1z_1.d1y_1.f17();
            if (this.a1z_1.h1y_1 > 0 && !(this.b1z_1 === this.a1z_1.a1y_1.h1(this.a1z_1.h1y_1))) {
              var oldMatchIndex = this.a1z_1.h1y_1;
              while (this.a1z_1.h1y_1 > 0 && !(this.b1z_1 === this.a1z_1.a1y_1.h1(this.a1z_1.h1y_1))) {
                this.a1z_1.h1y_1 = this.a1z_1.e1y_1[this.a1z_1.h1y_1 - 1 | 0];
              }
              var retained = fromInt(oldMatchIndex - this.a1z_1.h1y_1 | 0);
              ByteChannelScanner$checkBounds(this.a1z_1, retained);
              var tmp_0 = this.a1z_1;
              var tmp_1 = this.a1z_1.g1y_1;
              var tmp_2 = this.a1z_1.b1y_1.p1x();
              tmp_0.g1y_1 = add(tmp_1, this.a1z_1.f1y_1.c18(tmp_2 instanceof Buffer ? tmp_2 : THROW_CCE(), retained));
              if (this.a1z_1.h1y_1 === 0 && !(this.b1z_1 === this.a1z_1.a1y_1.h1(this.a1z_1.h1y_1))) {
                this.q8_1 = 6;
                suspendResult = writeByte(this.a1z_1.b1y_1, this.b1z_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.q8_1 = 4;
                continue $sm;
              }
            } else {
              this.q8_1 = 5;
              continue $sm;
            }

          case 4:
            this.q8_1 = 5;
            continue $sm;
          case 5:
            this.a1z_1.h1y_1 = this.a1z_1.h1y_1 + 1 | 0;
            if (this.a1z_1.h1y_1 === this.a1z_1.a1y_1.d1()) {
              return true;
            }

            this.a1z_1.f1y_1.v18(this.b1z_1);
            this.q8_1 = 1;
            continue $sm;
          case 6:
            var _unary__edvuaz = this.a1z_1.g1y_1;
            this.a1z_1.g1y_1 = add(_unary__edvuaz, get_ONE());
            return false;
          case 7:
            return false;
          case 8:
            throw this.t8_1;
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
  function ByteChannelScanner(channel, matchString, writeChannel, limit) {
    limit = limit === VOID ? new Long(-1, 2147483647) : limit;
    this.z1x_1 = channel;
    this.a1y_1 = matchString;
    this.b1y_1 = writeChannel;
    this.c1y_1 = limit;
    // Inline function 'kotlin.require' call
    if (!(this.a1y_1.d1() > 0)) {
      var message = 'Empty match string not permitted for scanning';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    this.d1y_1 = this.z1x_1.o1x();
    this.e1y_1 = ByteChannelScanner$buildPartialMatchTable(this);
    this.f1y_1 = new Buffer();
    this.g1y_1 = new Long(0, 0);
    this.h1y_1 = 0;
  }
  protoOf(ByteChannelScanner).o1z = function (ignoreMissing, $completion) {
    return (new ByteChannelScanner$$findNextCOROUTINE$(this, ignoreMissing, $completion)).y8();
  };
  function attachJob(_this__u8e3s4, job) {
    job.r1b(true, VOID, attachJob$lambda(_this__u8e3s4));
  }
  function attachWriterJob(_this__u8e3s4, writerJob) {
    var tmp = writerJob.p1z_1;
    var tmp0_safe_receiver = tmp instanceof ByteChannel ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.y1x(attachWriterJob$lambda(_this__u8e3s4));
    }
  }
  function attachJob$lambda($this_attachJob) {
    return function (it) {
      if (!(it == null)) {
        $this_attachJob.x1x(it);
      }
      return Unit$instance;
    };
  }
  function attachWriterJob$lambda($this_attachWriterJob) {
    return function (cause) {
      if (!(cause == null)) {
        $this_attachWriterJob.x1x(cause);
      }
      return Unit$instance;
    };
  }
  var ByteReadChannel$Companion$instance;
  function ByteReadChannel$Companion$getInstance() {
    ByteReadChannel$static_init();
    return ByteReadChannel$Companion$instance;
  }
  function ByteReadChannel$Companion$Empty$1() {
    this.r1z_1 = null;
    this.s1z_1 = new Buffer();
  }
  protoOf(ByteReadChannel$Companion$Empty$1).c1w = function () {
    return this.r1z_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).r1x = function () {
    return true;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).o1x = function () {
    return this.s1z_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).u1x = function (min, $completion) {
    return false;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).x1x = function (cause) {
  };
  var ByteReadChannel$static_init_state;
  function ByteReadChannel$static_init() {
    var state = ByteReadChannel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteReadChannel_1);
    }
    ByteReadChannel$static_init_state = 0;
    try {
      if (ByteReadChannel$Companion$instance == null)
        new ByteReadChannel$Companion();
    } catch ($p) {
      var reason = $p;
      ByteReadChannel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteReadChannel$Companion() {
    ByteReadChannel$Companion$instance = this;
    this.t1z_1 = new ByteReadChannel$Companion$Empty$1();
  }
  function ByteReadChannel_1() {
  }
  function cancel_0(_this__u8e3s4) {
    _this__u8e3s4.x1x(IOException$IOException_init_$Create$('Channel was cancelled'));
  }
  function readBuffer(_this__u8e3s4, $completion) {
    return (new $readBufferCOROUTINE$(_this__u8e3s4, $completion)).y8();
  }
  function toByteArray(_this__u8e3s4, $completion) {
    return (new $toByteArrayCOROUTINE$(_this__u8e3s4, $completion)).y8();
  }
  function copyTo(_this__u8e3s4, channel, limit, $completion) {
    return (new $copyToCOROUTINE$(_this__u8e3s4, channel, limit, $completion)).y8();
  }
  function rethrowCloseCauseIfNeeded(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.c1w();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function discard(_this__u8e3s4, max, $completion) {
    max = max === VOID ? new Long(-1, 2147483647) : max;
    return (new $discardCOROUTINE$(_this__u8e3s4, max, $completion)).y8();
  }
  function copyTo_0(_this__u8e3s4, channel, $completion) {
    return (new $copyToCOROUTINE$_0(_this__u8e3s4, channel, $completion)).y8();
  }
  function readAvailable(_this__u8e3s4, buffer, offset, length, $completion) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    return (new $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, $completion)).y8();
  }
  function skipIfFound(_this__u8e3s4, byteString, $completion) {
    return (new $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, $completion)).y8();
  }
  function readPacket(_this__u8e3s4, packet, $completion) {
    return (new $readPacketCOROUTINE$(_this__u8e3s4, packet, $completion)).y8();
  }
  function readUntil(_this__u8e3s4, matchString, writeChannel, limit, ignoreMissing, $completion) {
    limit = limit === VOID ? new Long(-1, 2147483647) : limit;
    ignoreMissing = ignoreMissing === VOID ? false : ignoreMissing;
    return (new ByteChannelScanner(_this__u8e3s4, matchString, writeChannel, limit)).o1z(ignoreMissing, $completion);
  }
  function readLineStrictTo(_this__u8e3s4, out, limit, lineEnding, $completion) {
    limit = limit === VOID ? new Long(-1, 2147483647) : limit;
    lineEnding = lineEnding === VOID ? LineEnding$Default$getInstance() : lineEnding;
    // Inline function 'kotlin.require' call
    if (!(compare(limit, new Long(0, 0)) >= 0)) {
      var message = 'Limit (' + limit.toString() + ') should be non-negative';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    return internalReadLineTo(_this__u8e3s4, out, limit, lineEnding.equals(LineEnding$Lenient$getInstance()), true, $completion);
  }
  function get_availableForRead(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.o1x().b17().d1());
  }
  function peek(_this__u8e3s4, count, $completion) {
    return (new $peekCOROUTINE$(_this__u8e3s4, count, $completion)).y8();
  }
  function internalReadLineTo(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion) {
    return (new $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion)).y8();
  }
  function throwEndOfStreamException(consumed) {
    throw EOFException$EOFException_init_$Create$('Unexpected end of stream after reading ' + consumed.toString() + ' bytes');
  }
  function throwTooLongLineException(limit) {
    throw new TooLongLineException('Line exceeds limit of ' + limit.toString() + ' bytes');
  }
  function rethrowCloseCauseIfNeeded_0(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.c1w();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count) {
    if (compare(count, new Long(0, 0)) > 0) {
      if (outBuffer._v == null) {
        outBuffer._v = new Buffer();
      }
      outBuffer._v.p18(readBuffer, count);
      consumed._v = add(consumed._v, count);
    }
  }
  function internalReadLineTo$appendOrBuffer(outBuffer, $out, readBuffer, consumed, count) {
    if (outBuffer._v == null) {
      if (compare(count, new Long(0, 0)) > 0) {
        $out.b1(readString(readBuffer, count));
        consumed._v = add(consumed._v, count);
      }
    } else {
      internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count);
    }
  }
  function internalReadLineTo$scanForSoleCr(_this__u8e3s4, $lenientLineEnding, lfIndex, limitLeft) {
    if (!$lenientLineEnding)
      return new Long(-1, -1);
    var tmp;
    if (equalsLong(lfIndex, new Long(-1, -1))) {
      // Inline function 'kotlin.Long.minus' call
      var this_0 = get_remaining(_this__u8e3s4);
      // Inline function 'kotlin.comparisons.minOf' call
      var b = subtract(this_0, fromInt(1));
      tmp = compare(limitLeft, b) <= 0 ? limitLeft : b;
    } else if (equalsLong(lfIndex, new Long(0, 0))) {
      tmp = new Long(0, 0);
    } else {
      // Inline function 'kotlin.Long.minus' call
      tmp = subtract(lfIndex, fromInt(1));
    }
    var endIndex = tmp;
    return indexOf(_this__u8e3s4, 13, VOID, endIndex);
  }
  function internalReadLineTo$discardCrlfOrCr(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion) {
    return (new $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion)).y8();
  }
  function $readBufferCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c20_1 = _this__u8e3s4;
  }
  protoOf($readBufferCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            this.d20_1 = new Buffer();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.c20_1.r1x()) {
              this.q8_1 = 4;
              continue $sm;
            }

            if (this.c20_1.o1x().c17()) {
              this.q8_1 = 2;
              suspendResult = this.c20_1.v1x(VOID, this);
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
            this.d20_1.u18(this.c20_1.o1x());
            this.q8_1 = 1;
            continue $sm;
          case 4:
            rethrowCloseCauseIfNeeded(this.c20_1);
            return this.d20_1;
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
  function $toByteArrayCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m20_1 = _this__u8e3s4;
  }
  protoOf($toByteArrayCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 2;
            this.q8_1 = 1;
            suspendResult = readBuffer(this.m20_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            return readBytes(ARGUMENT);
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
  function $copyToCOROUTINE$(_this__u8e3s4, channel, limit, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v20_1 = _this__u8e3s4;
    this.w20_1 = channel;
    this.x20_1 = limit;
  }
  protoOf($copyToCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 12;
            this.y20_1 = this.x20_1;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 8;
            this.r8_1 = 7;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            if (!(!this.v20_1.r1x() && compare(this.y20_1, new Long(0, 0)) > 0)) {
              this.q8_1 = 6;
              continue $sm;
            }

            if (this.v20_1.o1x().c17()) {
              this.q8_1 = 3;
              suspendResult = this.v20_1.v1x(VOID, this);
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
            var tmp0 = this.y20_1;
            var b = get_remaining(this.v20_1.o1x());
            var count = compare(tmp0, b) <= 0 ? tmp0 : b;
            this.v20_1.o1x().e18(this.w20_1.p1x(), count);
            this.y20_1 = subtract(this.y20_1, count);
            this.q8_1 = 5;
            suspendResult = this.w20_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.q8_1 = 2;
            continue $sm;
          case 6:
            this.r8_1 = 12;
            this.q8_1 = 10;
            continue $sm;
          case 7:
            this.r8_1 = 8;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              this.v20_1.x1x(cause);
              close_0(this.w20_1, cause);
              throw cause;
            } else {
              throw this.t8_1;
            }

          case 8:
            this.r8_1 = 12;
            this.z20_1 = this.t8_1;
            this.q8_1 = 9;
            suspendResult = this.w20_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 9:
            throw this.z20_1;
          case 10:
            this.r8_1 = 12;
            this.q8_1 = 11;
            suspendResult = this.w20_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            return subtract(this.x20_1, this.y20_1);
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
  function $discardCOROUTINE$(_this__u8e3s4, max, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.i21_1 = _this__u8e3s4;
    this.j21_1 = max;
  }
  protoOf($discardCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            this.k21_1 = this.j21_1;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!(compare(this.k21_1, new Long(0, 0)) > 0 && !this.i21_1.r1x())) {
              this.q8_1 = 4;
              continue $sm;
            }

            if (get_availableForRead(this.i21_1) === 0) {
              this.q8_1 = 2;
              suspendResult = this.i21_1.v1x(VOID, this);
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
            var tmp0 = this.k21_1;
            var b = get_remaining(this.i21_1.o1x());
            var count = compare(tmp0, b) <= 0 ? tmp0 : b;
            discard_0(this.i21_1.o1x(), count);
            this.k21_1 = subtract(this.k21_1, count);
            this.q8_1 = 1;
            continue $sm;
          case 4:
            return subtract(this.j21_1, this.k21_1);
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
  function $copyToCOROUTINE$_0(_this__u8e3s4, channel, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.t21_1 = _this__u8e3s4;
    this.u21_1 = channel;
  }
  protoOf($copyToCOROUTINE$_0).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 11;
            this.v21_1 = new Long(0, 0);
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 7;
            this.r8_1 = 6;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            if (!!this.t21_1.r1x()) {
              this.q8_1 = 5;
              continue $sm;
            }

            this.v21_1 = add(this.v21_1, this.t21_1.o1x().f18(this.u21_1.p1x()));
            this.q8_1 = 3;
            suspendResult = this.u21_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.q8_1 = 4;
            suspendResult = this.t21_1.v1x(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.q8_1 = 2;
            continue $sm;
          case 5:
            this.r8_1 = 11;
            this.q8_1 = 9;
            continue $sm;
          case 6:
            this.r8_1 = 7;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              this.t21_1.x1x(cause);
              close_0(this.u21_1, cause);
              throw cause;
            } else {
              throw this.t8_1;
            }

          case 7:
            this.r8_1 = 11;
            this.w21_1 = this.t8_1;
            this.q8_1 = 8;
            suspendResult = this.u21_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            throw this.w21_1;
          case 9:
            this.r8_1 = 11;
            this.q8_1 = 10;
            suspendResult = this.u21_1.m1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            return this.v21_1;
          case 11:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 11) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  function $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.f22_1 = _this__u8e3s4;
    this.g22_1 = buffer;
    this.h22_1 = offset;
    this.i22_1 = length;
  }
  protoOf($readAvailableCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            if (this.f22_1.r1x())
              return -1;
            if (this.f22_1.o1x().c17()) {
              this.q8_1 = 1;
              suspendResult = this.f22_1.v1x(VOID, this);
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
            if (this.f22_1.r1x())
              return -1;
            return readAvailable_0(this.f22_1.o1x(), this.g22_1, this.h22_1, this.i22_1);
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
  function $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r22_1 = _this__u8e3s4;
    this.s22_1 = byteString;
  }
  protoOf($skipIfFoundCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            this.q8_1 = 1;
            suspendResult = peek(this.r22_1, this.s22_1.d1(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            if (equals(ARGUMENT, this.s22_1)) {
              this.q8_1 = 3;
              suspendResult = discard(this.r22_1, fromInt(this.s22_1.d1()), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.q8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
          case 3:
            return true;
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
  function $readPacketCOROUTINE$(_this__u8e3s4, packet, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b23_1 = _this__u8e3s4;
    this.c23_1 = packet;
  }
  protoOf($readPacketCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 6;
            this.d23_1 = new Buffer();
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!(compare(this.d23_1.d1(), fromInt(this.c23_1)) < 0)) {
              this.q8_1 = 5;
              continue $sm;
            }

            if (this.b23_1.o1x().c17()) {
              this.q8_1 = 2;
              suspendResult = this.b23_1.v1x(VOID, this);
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
            if (this.b23_1.r1x()) {
              this.q8_1 = 5;
              continue $sm;
            } else {
              this.q8_1 = 4;
              continue $sm;
            }

          case 4:
            if (compare(get_remaining(this.b23_1.o1x()), subtract(numberToLong(this.c23_1), this.d23_1.d1())) > 0) {
              this.b23_1.o1x().e18(this.d23_1, subtract(numberToLong(this.c23_1), this.d23_1.d1()));
            } else {
              this.b23_1.o1x().f18(this.d23_1);
            }

            this.q8_1 = 1;
            continue $sm;
          case 5:
            if (compare(this.d23_1.d1(), fromInt(this.c23_1)) < 0) {
              throw EOFException$EOFException_init_$Create$('Not enough data available, required ' + this.c23_1 + ' bytes but only ' + this.d23_1.d1().toString() + ' available');
            }

            return this.d23_1;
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
  function $peekCOROUTINE$(_this__u8e3s4, count, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m23_1 = _this__u8e3s4;
    this.n23_1 = count;
  }
  protoOf($peekCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            if (this.m23_1.r1x())
              return null;
            this.q8_1 = 1;
            suspendResult = this.m23_1.u1x(this.n23_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (!suspendResult) {
              return null;
            } else {
              this.q8_1 = 2;
              continue $sm;
            }

          case 2:
            return readByteString(this.m23_1.o1x().g18(), this.n23_1);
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
  function $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w23_1 = _this__u8e3s4;
    this.x23_1 = out;
    this.y23_1 = limit;
    this.z23_1 = lenientLineEnding;
    this.a24_1 = throwOnIncompleteLine;
  }
  protoOf($internalReadLineToCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 27;
            this.e24_1 = this.w23_1.o1x();
            if (this.e24_1.c17()) {
              this.q8_1 = 1;
              suspendResult = this.w23_1.v1x(VOID, this);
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
            if (this.w23_1.r1x())
              return new Long(-1, -1);
            this.d24_1 = {_v: new Long(0, 0)};
            this.b24_1 = {_v: null};
            this.q8_1 = 3;
            continue $sm;
          case 3:
            this.q8_1 = 4;
            continue $sm;
          case 4:
            this.r8_1 = 24;
            this.q8_1 = 5;
            continue $sm;
          case 5:
            if (!(compare(this.d24_1._v, this.y23_1) < 0 && !this.w23_1.r1x())) {
              this.q8_1 = 15;
              continue $sm;
            }

            this.h24_1 = subtract(this.y23_1, this.d24_1._v);
            this.i24_1 = indexOf(this.e24_1, 10, VOID, this.h24_1);
            var crIndex = internalReadLineTo$scanForSoleCr(this.e24_1, this.z23_1, this.i24_1, this.h24_1);
            if (compare(crIndex, new Long(0, 0)) >= 0) {
              internalReadLineTo$appendOrBuffer(this.b24_1, this.x23_1, this.e24_1, this.d24_1, crIndex);
              discard_0(this.e24_1, new Long(1, 0));
              this.c24_1 = this.d24_1._v;
              this.r8_1 = 27;
              this.q8_1 = 25;
              continue $sm;
            } else {
              this.q8_1 = 6;
              continue $sm;
            }

          case 6:
            if (equalsLong(this.i24_1, new Long(0, 0))) {
              discard_0(this.e24_1, new Long(1, 0));
              this.c24_1 = this.d24_1._v;
              this.r8_1 = 27;
              this.q8_1 = 25;
              continue $sm;
            } else {
              this.q8_1 = 7;
              continue $sm;
            }

          case 7:
            if (compare(this.i24_1, new Long(0, 0)) > 0) {
              var tmp_0;
              var tmp_1 = this.e24_1.b17();
              var this_0 = this.i24_1;
              if (tmp_1.x17(subtract(this_0, fromInt(1))) === 13) {
                tmp_0 = new Long(1, 0);
              } else {
                tmp_0 = new Long(0, 0);
              }
              var isCrlf = tmp_0;
              internalReadLineTo$appendOrBuffer(this.b24_1, this.x23_1, this.e24_1, this.d24_1, subtract(this.i24_1, isCrlf));
              discard_0(this.e24_1, add(numberToLong(1), isCrlf));
              this.c24_1 = this.d24_1._v;
              this.r8_1 = 27;
              this.q8_1 = 25;
              continue $sm;
            } else {
              this.q8_1 = 8;
              continue $sm;
            }

          case 8:
            var tmp0 = this.h24_1;
            var b = get_remaining(this.e24_1);
            var count = compare(tmp0, b) <= 0 ? tmp0 : b;
            if (this.e24_1.b17().x17(subtract(count, fromInt(1))) === 13) {
              internalReadLineTo$appendOrBuffer(this.b24_1, this.x23_1, this.e24_1, this.d24_1, subtract(count, fromInt(1)));
              this.q8_1 = 9;
              suspendResult = internalReadLineTo$discardCrlfOrCr(this.e24_1, this.w23_1, this.z23_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.b24_1, this.e24_1, this.d24_1, count);
              this.q8_1 = 11;
              continue $sm;
            }

          case 9:
            if (suspendResult) {
              this.c24_1 = this.d24_1._v;
              this.r8_1 = 27;
              this.q8_1 = 25;
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.b24_1, this.e24_1, this.d24_1, new Long(1, 0));
              this.q8_1 = 10;
              continue $sm;
            }

          case 10:
            this.q8_1 = 11;
            continue $sm;
          case 11:
            if (compare(this.d24_1._v, this.y23_1) < 0 && equalsLong(get_remaining(this.e24_1), new Long(0, 0))) {
              this.q8_1 = 12;
              suspendResult = this.w23_1.v1x(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.g24_1 = false;
              this.q8_1 = 13;
              continue $sm;
            }

          case 12:
            this.g24_1 = !suspendResult;
            this.q8_1 = 13;
            continue $sm;
          case 13:
            if (this.g24_1) {
              this.q8_1 = 15;
              continue $sm;
            } else {
              this.q8_1 = 14;
              continue $sm;
            }

          case 14:
            this.q8_1 = 5;
            continue $sm;
          case 15:
            if (equalsLong(this.d24_1._v, new Long(0, 0)) && this.w23_1.r1x()) {
              this.c24_1 = new Long(-1, -1);
              this.r8_1 = 27;
              this.q8_1 = 25;
              continue $sm;
            } else {
              this.q8_1 = 16;
              continue $sm;
            }

          case 16:
            if (!(compare(this.d24_1._v, this.y23_1) <= 0)) {
              var message = 'Consumed bytes exceed the limit: ' + this.d24_1._v.toString() + ' > ' + this.y23_1.toString() + ". It's an implementation bug, please report it.";
              throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
            }

            if (equalsLong(this.d24_1._v, this.y23_1)) {
              if (equalsLong(this.y23_1, new Long(-1, 2147483647)))
                throw new TooLongLineException('Max line length exceeded');
              if (equalsLong(get_remaining(this.e24_1), new Long(0, 0))) {
                this.q8_1 = 18;
                suspendResult = this.w23_1.v1x(VOID, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.f24_1 = false;
                this.q8_1 = 19;
                continue $sm;
              }
            } else {
              this.q8_1 = 17;
              continue $sm;
            }

          case 17:
            if (this.a24_1) {
              throwEndOfStreamException(this.d24_1._v);
            }

            this.c24_1 = this.d24_1._v;
            this.r8_1 = 27;
            this.q8_1 = 25;
            continue $sm;
          case 18:
            this.f24_1 = !suspendResult;
            this.q8_1 = 19;
            continue $sm;
          case 19:
            if (this.f24_1) {
              throwEndOfStreamException(this.d24_1._v);
            } else {
              this.q8_1 = 20;
              continue $sm;
            }

            break;
          case 20:
            var tmp0_subject = this.e24_1.b17().x17(new Long(0, 0));
            if (tmp0_subject === 10) {
              discard_0(this.e24_1, new Long(1, 0));
              this.c24_1 = this.d24_1._v;
              this.r8_1 = 27;
              this.q8_1 = 25;
              continue $sm;
            } else {
              if (tmp0_subject === 13) {
                this.q8_1 = 21;
                suspendResult = internalReadLineTo$discardCrlfOrCr(this.e24_1, this.w23_1, this.z23_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.q8_1 = 23;
                continue $sm;
              }
            }

          case 21:
            if (suspendResult) {
              this.c24_1 = this.d24_1._v;
              this.r8_1 = 27;
              this.q8_1 = 25;
              continue $sm;
            } else {
              this.q8_1 = 22;
              continue $sm;
            }

          case 22:
            this.q8_1 = 23;
            continue $sm;
          case 23:
            throwTooLongLineException(this.y23_1);
            break;
          case 24:
            this.r8_1 = 27;
            var t = this.t8_1;
            if (!(this.b24_1._v == null)) {
              this.x23_1.b1(readString_0(this.b24_1._v));
            }

            throw t;
          case 25:
            var tmp_2 = this.c24_1;
            this.r8_1 = 27;
            if (!(this.b24_1._v == null)) {
              this.x23_1.b1(readString_0(this.b24_1._v));
            }

            return tmp_2;
          case 26:
            this.r8_1 = 27;
            if (!(this.b24_1._v == null)) {
              this.x23_1.b1(readString_0(this.b24_1._v));
            }

            return Unit$instance;
          case 27:
            throw this.t8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.r8_1 === 27) {
          throw e;
        } else {
          this.q8_1 = this.r8_1;
          this.t8_1 = e;
        }
      }
     while (true);
  };
  function $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r24_1 = _this__u8e3s4;
    this.s24_1 = $this_internalReadLineTo;
    this.t24_1 = $lenientLineEnding;
  }
  protoOf($internalReadLineTo$discardCrlfOrCrCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 5;
            if (compare(get_remaining(this.r24_1), new Long(2, 0)) >= 0) {
              this.v24_1 = true;
              this.q8_1 = 2;
              continue $sm;
            } else {
              this.q8_1 = 1;
              suspendResult = this.s24_1.u1x(2, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.v24_1 = suspendResult;
            this.q8_1 = 2;
            continue $sm;
          case 2:
            if (this.v24_1) {
              this.u24_1 = this.r24_1.b17().x17(new Long(1, 0)) === 10;
              this.q8_1 = 3;
              continue $sm;
            } else {
              this.u24_1 = false;
              this.q8_1 = 3;
              continue $sm;
            }

          case 3:
            if (this.u24_1) {
              discard_0(this.r24_1, new Long(2, 0));
              return true;
            } else {
              this.q8_1 = 4;
              continue $sm;
            }

          case 4:
            if (this.t24_1) {
              discard_0(this.r24_1, new Long(1, 0));
              return true;
            }

            return false;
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
  function ByteWriteChannel() {
  }
  function flushIfNeeded(_this__u8e3s4, $completion) {
    return (new $flushIfNeededCOROUTINE$(_this__u8e3s4, $completion)).y8();
  }
  function $flushIfNeededCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.e25_1 = _this__u8e3s4;
  }
  protoOf($flushIfNeededCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            rethrowCloseCauseIfNeeded_0(this.e25_1);
            if (this.e25_1.n1x() || get_size(this.e25_1.p1x()) >= 1048576) {
              this.q8_1 = 1;
              suspendResult = this.e25_1.m1x(this);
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
  function ByteWriteChannel$flushAndClose$ref(p0) {
    var i = new ByteWriteChannel$flushAndClose$ref_0(p0);
    return constructCallableReference(function ($completion) {
      return i.j25($completion);
    }, 0, 1, 14, 'flushAndClose', [p0]);
  }
  function get_NO_CALLBACK() {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return NO_CALLBACK;
  }
  var NO_CALLBACK;
  function WriterJob(channel, job) {
    this.p1z_1 = channel;
    this.q1z_1 = job;
  }
  protoOf(WriterJob).k1g = function () {
    return this.q1z_1;
  };
  function writer(_this__u8e3s4, coroutineContext, channel, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$getInstance() : coroutineContext;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    // Inline function 'kotlin.apply' call
    var this_0 = launch(_this__u8e3s4, coroutineContext, VOID, writer$slambda_0(block, channel, null));
    this_0.p1b(writer$lambda(channel));
    var job = this_0;
    return new WriterJob(channel, job);
  }
  function WriterScope(channel, coroutineContext) {
    this.k25_1 = channel;
    this.l25_1 = coroutineContext;
  }
  protoOf(WriterScope).n1a = function () {
    return this.l25_1;
  };
  function invokeOnCompletion(_this__u8e3s4, block) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return _this__u8e3s4.k1g().p1b(block);
  }
  function writeFully(_this__u8e3s4, value, startIndex, endIndex, $completion) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? value.length : endIndex;
    _this__u8e3s4.p1x().l18(value, startIndex, endIndex);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function close_0(_this__u8e3s4, cause) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    if (cause == null) {
      fireAndForget(ByteWriteChannel$flushAndClose$ref(_this__u8e3s4));
    } else {
      _this__u8e3s4.x1x(cause);
    }
  }
  function writePacket(_this__u8e3s4, source, $completion) {
    return (new $writePacketCOROUTINE$(_this__u8e3s4, source, $completion)).y8();
  }
  function writer_0(_this__u8e3s4, coroutineContext, autoFlush, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$getInstance() : coroutineContext;
    autoFlush = autoFlush === VOID ? false : autoFlush;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return writer(_this__u8e3s4, coroutineContext, new ByteChannel(autoFlush), block);
  }
  function fireAndForget(_this__u8e3s4) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    startCoroutineCancellable(_this__u8e3s4, get_NO_CALLBACK());
  }
  function writeByte(_this__u8e3s4, value, $completion) {
    _this__u8e3s4.p1x().v18(value);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function NO_CALLBACK$1() {
    this.w25_1 = EmptyCoroutineContext$getInstance();
  }
  protoOf(NO_CALLBACK$1).w8 = function () {
    return this.w25_1;
  };
  protoOf(NO_CALLBACK$1).x8 = function (result) {
    return Unit$instance;
  };
  protoOf(NO_CALLBACK$1).b9 = function (result) {
    return this.x8(result);
  };
  function writer$slambda($block, $channel, resultContinuation) {
    this.f26_1 = $block;
    this.g26_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(writer$slambda).o26 = function ($this$launch, $completion) {
    return this.p26($this$launch, $completion).y8();
  };
  protoOf(writer$slambda).m9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o26(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(writer$slambda).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 14;
            this.k26_1 = Job(get_job(this.h26_1.n1a()));
            this.q8_1 = 1;
            continue $sm;
          case 1:
            this.r8_1 = 4;
            this.r8_1 = 3;
            this.q8_1 = 2;
            suspendResult = this.f26_1(new WriterScope(this.g26_1, this.h26_1.n1a().lh(this.k26_1)), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.k26_1.f1h();
            if (get_job(this.h26_1.n1a()).j1b()) {
              this.g26_1.x1x(get_job(this.h26_1.n1a()).m1b());
            }

            this.r8_1 = 14;
            this.q8_1 = 9;
            continue $sm;
          case 3:
            this.r8_1 = 4;
            if (this.t8_1 instanceof Error) {
              var cause = this.t8_1;
              cancel(this.k26_1, 'Exception thrown while writing to channel', cause);
              this.g26_1.x1x(cause);
              this.r8_1 = 14;
              this.q8_1 = 9;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 4:
            this.r8_1 = 14;
            this.l26_1 = this.t8_1;
            this.q8_1 = 5;
            suspendResult = this.k26_1.t1b(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.h26_1;
            this.r8_1 = 7;
            this.n26_1 = Result$Companion$instance;
            this.q8_1 = 6;
            suspendResult = this.g26_1.w1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            this.n26_1;
            this.m26_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.r8_1 = 14;
            this.q8_1 = 8;
            continue $sm;
          case 7:
            this.r8_1 = 14;
            if (this.t8_1 instanceof Error) {
              var e = this.t8_1;
              this.m26_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.q8_1 = 8;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 8:
            this.r8_1 = 14;
            throw this.l26_1;
          case 9:
            this.r8_1 = 14;
            this.q8_1 = 10;
            suspendResult = this.k26_1.t1b(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.h26_1;
            this.r8_1 = 12;
            this.j26_1 = Result$Companion$instance;
            this.q8_1 = 11;
            suspendResult = this.g26_1.w1x(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            this.j26_1;
            this.i26_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.r8_1 = 14;
            this.q8_1 = 13;
            continue $sm;
          case 12:
            this.r8_1 = 14;
            if (this.t8_1 instanceof Error) {
              var e_0 = this.t8_1;
              this.i26_1 = Result$__init__impl__6qmjmw(createFailure(e_0));
              this.q8_1 = 13;
              continue $sm;
            } else {
              throw this.t8_1;
            }

          case 13:
            this.r8_1 = 14;
            return Unit$instance;
          case 14:
            throw this.t8_1;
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
  protoOf(writer$slambda).p26 = function ($this$launch, completion) {
    var i = new writer$slambda(this.f26_1, this.g26_1, completion);
    i.h26_1 = $this$launch;
    return i;
  };
  function writer$slambda_0($block, $channel, resultContinuation) {
    var i = new writer$slambda($block, $channel, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.o26($this$launch, $completion);
    }, 1);
  }
  function writer$lambda($channel) {
    return function (it) {
      if (!(it == null) && !$channel.q1x()) {
        $channel.x1x(it);
      }
      return Unit$instance;
    };
  }
  function ByteWriteChannel$flushAndClose$ref_0(p0) {
    KFunctionImpl.call(this, 1, 1, 14);
    this.i25_1 = p0;
  }
  protoOf(ByteWriteChannel$flushAndClose$ref_0).j25 = function ($completion) {
    return this.i25_1.w1x($completion);
  };
  protoOf(ByteWriteChannel$flushAndClose$ref_0).l9 = function ($completion) {
    return this.j25($completion);
  };
  function $writePacketCOROUTINE$(_this__u8e3s4, source, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.u25_1 = _this__u8e3s4;
    this.v25_1 = source;
  }
  protoOf($writePacketCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 4;
            this.q8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.v25_1.c17()) {
              this.q8_1 = 3;
              continue $sm;
            }

            this.u25_1.p1x().p18(this.v25_1, get_remaining(this.v25_1));
            this.q8_1 = 2;
            suspendResult = flushIfNeeded(this.u25_1, this);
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
  var properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
  function _init_properties_ByteWriteChannelOperations_kt__i7slrs() {
    var state = properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 0;
    try {
      NO_CALLBACK = new NO_CALLBACK$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_CLOSED() {
    _init_properties_CloseToken_kt__9ucr41();
    return CLOSED;
  }
  var CLOSED;
  var CloseToken$Companion$instance;
  function CloseToken$Companion() {
  }
  function CloseToken$access$_get_origin__2c8fum($this) {
    return $this.s1x_1;
  }
  function CloseToken(origin) {
    this.s1x_1 = origin;
  }
  protoOf(CloseToken).t1x = function () {
    return !(this.s1x_1 == null);
  };
  var properties_initialized_CloseToken_kt_lgg8zn;
  function _init_properties_CloseToken_kt__9ucr41() {
    var state = properties_initialized_CloseToken_kt_lgg8zn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CloseToken_kt_lgg8zn = 0;
    try {
      CLOSED = new CloseToken(null);
    } catch ($p) {
      var reason = $p;
      properties_initialized_CloseToken_kt_lgg8zn = 2;
      staticInitializationFailure(reason);
    }
  }
  function CountedByteReadChannel$transferFromDelegate($this) {
    CountedByteReadChannel$updateConsumed($this);
    var appended = $this.r26_1.u18($this.q26_1.o1x());
    $this.s26_1 = add($this.s26_1, appended);
  }
  function CountedByteReadChannel$updateConsumed($this) {
    $this.t26_1 = add($this.t26_1, subtract($this.s26_1, $this.r26_1.d1()));
    $this.s26_1 = $this.r26_1.d1();
  }
  function CountedByteReadChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c27_1 = _this__u8e3s4;
    this.d27_1 = min;
  }
  protoOf(CountedByteReadChannel$$awaitContentCOROUTINE$).y8 = function () {
    var suspendResult = this.s8_1;
    $sm: do
      try {
        var tmp = this.q8_1;
        switch (tmp) {
          case 0:
            this.r8_1 = 3;
            if (compare(this.c27_1.o1x().d1(), fromInt(this.d27_1)) >= 0) {
              return true;
            }

            this.q8_1 = 1;
            suspendResult = this.c27_1.q26_1.u1x(this.d27_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (suspendResult) {
              CountedByteReadChannel$transferFromDelegate(this.c27_1);
              return true;
            } else {
              this.q8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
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
  function CountedByteReadChannel(delegate) {
    this.q26_1 = delegate;
    this.r26_1 = new Buffer();
    this.s26_1 = new Long(0, 0);
    this.t26_1 = new Long(0, 0);
  }
  protoOf(CountedByteReadChannel).e27 = function () {
    CountedByteReadChannel$updateConsumed(this);
    return this.t26_1;
  };
  protoOf(CountedByteReadChannel).c1w = function () {
    return this.q26_1.c1w();
  };
  protoOf(CountedByteReadChannel).r1x = function () {
    return this.r26_1.c17() && this.q26_1.r1x();
  };
  protoOf(CountedByteReadChannel).o1x = function () {
    CountedByteReadChannel$transferFromDelegate(this);
    return this.r26_1;
  };
  protoOf(CountedByteReadChannel).u1x = function (min, $completion) {
    return (new CountedByteReadChannel$$awaitContentCOROUTINE$(this, min, $completion)).y8();
  };
  protoOf(CountedByteReadChannel).x1x = function (cause) {
    this.q26_1.x1x(cause);
    this.r26_1.g4();
  };
  function counted(_this__u8e3s4) {
    return new CountedByteReadChannel(_this__u8e3s4);
  }
  function readText(_this__u8e3s4) {
    return readString_1(_this__u8e3s4);
  }
  function ClosedByteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    IOException$IOException_init_$Init$(cause == null ? null : cause.message, cause, this);
    captureStack(this, ClosedByteChannelException);
  }
  function ClosedReadChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedReadChannelException);
  }
  function ClosedWriteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedWriteChannelException);
  }
  var LineEnding$static_init_state;
  function LineEnding$static_init() {
    var state = LineEnding$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEnding);
    }
    LineEnding$static_init_state = 0;
    try {
      LineEnding$Default$instance = new LineEnding('Default', 0);
      LineEnding$Lenient$instance = new LineEnding('Lenient', 1);
    } catch ($p) {
      var reason = $p;
      LineEnding$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LineEnding$Default$instance;
  var LineEnding$Lenient$instance;
  function LineEnding$Default$getInstance() {
    LineEnding$static_init();
    return LineEnding$Default$instance;
  }
  function LineEnding$Lenient$getInstance() {
    LineEnding$static_init();
    return LineEnding$Lenient$instance;
  }
  function LineEnding(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var LineEndingMode$Companion$instance;
  function LineEndingMode$Companion$getInstance() {
    LineEndingMode$static_init();
    return LineEndingMode$Companion$instance;
  }
  var LineEndingMode$static_init_state;
  function LineEndingMode$static_init() {
    var state = LineEndingMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEndingMode);
    }
    LineEndingMode$static_init_state = 0;
    try {
      if (LineEndingMode$Companion$instance == null)
        new LineEndingMode$Companion();
    } catch ($p) {
      var reason = $p;
      LineEndingMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LineEndingMode$__init__impl__4ydwzr(mode) {
    LineEndingMode$static_init();
    return mode;
  }
  function LineEndingMode$_get_mode__axca1a($this) {
    return $this;
  }
  function LineEndingMode$contains_impl_krem48($this, other) {
    return (LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other)) === LineEndingMode$_get_mode__axca1a($this);
  }
  function LineEndingMode$plus_impl_99mmfn($this, other) {
    return LineEndingMode$__init__impl__4ydwzr(LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other));
  }
  function LineEndingMode$toString_impl_rsn63p($this) {
    var tmp;
    if ($this === LineEndingMode$Companion$getInstance().f27_1) {
      tmp = 'CR';
    } else if ($this === LineEndingMode$Companion$getInstance().g27_1) {
      tmp = 'LF';
    } else if ($this === LineEndingMode$Companion$getInstance().h27_1) {
      tmp = 'CRLF';
    } else {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = LineEndingMode$Companion$getInstance().j27_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var it = element.k27_1;
        if (LineEndingMode$contains_impl_krem48($this, it)) {
          destination.c1(element);
        }
      }
      tmp = toString_1(destination);
    }
    return tmp;
  }
  function LineEndingMode$Companion() {
    LineEndingMode$Companion$instance = this;
    this.f27_1 = LineEndingMode$__init__impl__4ydwzr(1);
    this.g27_1 = LineEndingMode$__init__impl__4ydwzr(2);
    this.h27_1 = LineEndingMode$__init__impl__4ydwzr(4);
    this.i27_1 = LineEndingMode$__init__impl__4ydwzr(7);
    this.j27_1 = listOf([new LineEndingMode(this.f27_1), new LineEndingMode(this.g27_1), new LineEndingMode(this.h27_1)]);
  }
  function LineEndingMode$hashCode_impl_lhaz2k($this) {
    return $this;
  }
  function LineEndingMode$equals_impl_h6m2s8($this, other) {
    if (!(other instanceof LineEndingMode))
      return false;
    if (!($this === other.k27_1))
      return false;
    return true;
  }
  function LineEndingMode(mode) {
    LineEndingMode$Companion$getInstance();
    this.k27_1 = mode;
  }
  protoOf(LineEndingMode).toString = function () {
    return LineEndingMode$toString_impl_rsn63p(this.k27_1);
  };
  protoOf(LineEndingMode).hashCode = function () {
    return LineEndingMode$hashCode_impl_lhaz2k(this.k27_1);
  };
  protoOf(LineEndingMode).equals = function (other) {
    return LineEndingMode$equals_impl_h6m2s8(this.k27_1, other);
  };
  function SourceByteReadChannel(source) {
    this.l27_1 = source;
    this.m27_1 = null;
  }
  protoOf(SourceByteReadChannel).c1w = function () {
    var tmp0_safe_receiver = this.m27_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).o1h();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(SourceByteReadChannel).r1x = function () {
    return this.l27_1.c17();
  };
  protoOf(SourceByteReadChannel).o1x = function () {
    var tmp0_safe_receiver = this.c1w();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.l27_1.b17();
  };
  protoOf(SourceByteReadChannel).u1x = function (min, $completion) {
    var tmp0_safe_receiver = this.c1w();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.l27_1.e17(fromInt(min));
  };
  protoOf(SourceByteReadChannel).x1x = function (cause) {
    if (!(this.m27_1 == null))
      return Unit$instance;
    this.l27_1.g4();
    var tmp1_elvis_lhs = cause == null ? null : cause.message;
    this.m27_1 = new CloseToken(IOException$IOException_init_$Create$_0(tmp1_elvis_lhs == null ? 'Channel was cancelled' : tmp1_elvis_lhs, cause));
  };
  function decode(_this__u8e3s4, input, max) {
    max = max === VOID ? 2147483647 : max;
    var tmp0 = fromInt(max);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = input.b17().d1();
    var tmp$ret$0 = compare(tmp0, b) <= 0 ? tmp0 : b;
    // Inline function 'kotlin.text.buildString' call
    var capacity = convertToInt(tmp$ret$0);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    decode_0(_this__u8e3s4, input, this_0, max);
    return this_0.toString();
  }
  function encode(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    encodeToImpl(_this__u8e3s4, builder, input, fromIndex, toIndex);
    return builder;
  }
  function TooLongLineException(message) {
    MalformedInputException.call(this, message);
    captureStack(this, TooLongLineException);
  }
  function encodeToImpl(_this__u8e3s4, destination, input, fromIndex, toIndex) {
    var start = fromIndex;
    if (start >= toIndex)
      return Unit$instance;
    $l$loop: while (true) {
      var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, destination);
      // Inline function 'kotlin.check' call
      if (!(rc >= 0)) {
        throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
      }
      start = start + rc | 0;
      if (start >= toIndex)
        break $l$loop;
    }
  }
  function canRead(_this__u8e3s4) {
    return !_this__u8e3s4.c17();
  }
  function readBytes(_this__u8e3s4, count) {
    count = count === VOID ? convertToInt(_this__u8e3s4.d1()) : count;
    return readByteArray(_this__u8e3s4, count);
  }
  function BytePacketBuilder() {
    return new Buffer();
  }
  function writeFully_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    _this__u8e3s4.l18(buffer, offset, offset + length | 0);
  }
  function build(_this__u8e3s4) {
    return _this__u8e3s4.b17();
  }
  function get_size(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.b17().d1());
  }
  var ByteReadPacketEmpty;
  function ByteReadPacket(array, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? array.length : length;
    _init_properties_ByteReadPacket_kt__28475y();
    // Inline function 'kotlin.apply' call
    var this_0 = new Buffer();
    this_0.l18(array, offset, offset + length | 0);
    return this_0;
  }
  function get_remaining(_this__u8e3s4) {
    _init_properties_ByteReadPacket_kt__28475y();
    return _this__u8e3s4.b17().d1();
  }
  function takeWhile(_this__u8e3s4, block) {
    _init_properties_ByteReadPacket_kt__28475y();
    while (!_this__u8e3s4.c17() && block(_this__u8e3s4.b17())) {
    }
  }
  function discard_0(_this__u8e3s4, count) {
    count = count === VOID ? new Long(-1, 2147483647) : count;
    _init_properties_ByteReadPacket_kt__28475y();
    _this__u8e3s4.e17(count);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = get_remaining(_this__u8e3s4);
    var countToDiscard = compare(count, b) <= 0 ? count : b;
    _this__u8e3s4.b17().z17(countToDiscard);
    return countToDiscard;
  }
  var properties_initialized_ByteReadPacket_kt_hw4st4;
  function _init_properties_ByteReadPacket_kt__28475y() {
    var state = properties_initialized_ByteReadPacket_kt_hw4st4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteReadPacket_kt_hw4st4 = 0;
    try {
      ByteReadPacketEmpty = new Buffer();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteReadPacket_kt_hw4st4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readAvailable_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    var result = _this__u8e3s4.a18(buffer, offset, offset + length | 0);
    return result === -1 ? 0 : result;
  }
  function toByteArray_0(_this__u8e3s4, charset) {
    charset = charset === VOID ? Charsets$getInstance().n27_1 : charset;
    if (charset.equals(Charsets$getInstance().n27_1))
      return encodeToByteArray(_this__u8e3s4);
    return encodeToByteArray_0(charset.q27(), _this__u8e3s4, 0, _this__u8e3s4.length);
  }
  function writeText(_this__u8e3s4, text, fromIndex, toIndex, charset) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(text) : toIndex;
    charset = charset === VOID ? Charsets$getInstance().n27_1 : charset;
    if (charset === Charsets$getInstance().n27_1) {
      return writeString(_this__u8e3s4, toString_1(text), fromIndex, toIndex);
    }
    encodeToImpl(charset.q27(), _this__u8e3s4, text, fromIndex, toIndex);
  }
  function get_ByteArrayPool() {
    _init_properties_ByteArrayPool_kt__kfi3uj();
    return ByteArrayPool;
  }
  var ByteArrayPool;
  function ByteArrayPool$1() {
    DefaultPool.call(this, 128);
  }
  protoOf(ByteArrayPool$1).u27 = function () {
    return new Int8Array(4096);
  };
  var properties_initialized_ByteArrayPool_kt_td6pfh;
  function _init_properties_ByteArrayPool_kt__kfi3uj() {
    var state = properties_initialized_ByteArrayPool_kt_td6pfh;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteArrayPool_kt_td6pfh = 0;
    try {
      ByteArrayPool = new ByteArrayPool$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteArrayPool_kt_td6pfh = 2;
      staticInitializationFailure(reason);
    }
  }
  function ObjectPool() {
  }
  function NoPoolImpl() {
  }
  protoOf(NoPoolImpl).c28 = function (instance) {
    return Unit$instance;
  };
  protoOf(NoPoolImpl).y1d = function () {
    return Unit$instance;
  };
  function MalformedInputException(message) {
    IOException$IOException_init_$Init$_0(message, this);
    captureStack(this, MalformedInputException);
  }
  var Charset$Companion$instance;
  function Charset$Companion() {
  }
  protoOf(Charset$Companion).d28 = function (name) {
    switch (name) {
      case 'UTF-8':
      case 'utf-8':
      case 'UTF8':
      case 'utf8':
        return Charsets$getInstance().n27_1;
    }
    var tmp;
    switch (name) {
      case 'ISO-8859-1':
      case 'iso-8859-1':
        var tmp_0 = true;
        break;
      default:
        // Inline function 'kotlin.let' call

        var it = replace_0(name, Char$__init__impl__fq95zl(95), Char$__init__impl__fq95zl(45));
        var tmp_1;
        if (it === 'iso-8859-1') {
          tmp_1 = true;
        } else {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_1 = it.toLowerCase() === 'iso-8859-1';
        }

        tmp_0 = tmp_1;
        break;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = name === 'latin1' || name === 'Latin1';
    }
    if (tmp) {
      return Charsets$getInstance().o27_1;
    }
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Charset ' + name + ' is not supported');
  };
  function Charset(_name) {
    this.p27_1 = _name;
  }
  protoOf(Charset).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !(this.constructor == other.constructor))
      return false;
    if (!(other instanceof Charset))
      THROW_CCE();
    return this.p27_1 === other.p27_1;
  };
  protoOf(Charset).hashCode = function () {
    return getStringHashCode(this.p27_1);
  };
  protoOf(Charset).toString = function () {
    return this.p27_1;
  };
  function get_name(_this__u8e3s4) {
    return _this__u8e3s4.p27_1;
  }
  var Charsets$instance;
  function Charsets$getInstance() {
    if (Charsets$instance == null)
      new Charsets();
    return Charsets$instance;
  }
  function Charsets() {
    Charsets$instance = this;
    this.n27_1 = new CharsetImpl('UTF-8');
    this.o27_1 = new CharsetImpl('ISO-8859-1');
  }
  function CharsetDecoder(_charset) {
    this.f28_1 = _charset;
  }
  function forName(_this__u8e3s4, name) {
    return Charset$Companion$instance.d28(name);
  }
  function CharsetEncoder(_charset) {
    this.g28_1 = _charset;
  }
  function decode_0(_this__u8e3s4, input, dst, max) {
    var decoder = Decoder(get_name(get_charset(_this__u8e3s4)), true);
    input.e17(fromInt(max));
    var tmp0 = input.b17().d1();
    // Inline function 'kotlin.comparisons.minOf' call
    var b = fromInt(max);
    var count = compare(tmp0, b) <= 0 ? tmp0 : b;
    var array = readByteArray(input, convertToInt(count));
    var tmp;
    try {
      // Inline function 'org.khronos.webgl.toInt8Array' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = decoder.h28(array);
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        var tmp0_elvis_lhs = cause.message;
        throw new MalformedInputException('Failed to decode bytes: ' + (tmp0_elvis_lhs == null ? 'no cause provided' : tmp0_elvis_lhs));
      } else {
        throw $p;
      }
    }
    var result = tmp;
    dst.b1(result);
    return result.length;
  }
  function encodeImpl(_this__u8e3s4, input, fromIndex, toIndex, dst) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(fromIndex <= toIndex)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    if (get_charset_0(_this__u8e3s4).equals(Charsets$getInstance().o27_1)) {
      return encodeISO88591(input, fromIndex, toIndex, dst);
    }
    // Inline function 'kotlin.require' call
    if (!(get_charset_0(_this__u8e3s4) === Charsets$getInstance().n27_1)) {
      var message_0 = 'Only UTF-8 encoding is supported in JS';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message_0));
    }
    var encoder = new TextEncoder();
    // Inline function 'kotlin.text.substring' call
    var tmp$ret$5 = toString_1(charSequenceSubSequence(input, fromIndex, toIndex));
    var result = encoder.encode(tmp$ret$5);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    dst.o18(result);
    return result.length;
  }
  function encodeToByteArray_0(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    return encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex);
  }
  function CharsetImpl(name) {
    Charset.call(this, name);
  }
  protoOf(CharsetImpl).q27 = function () {
    return new CharsetEncoderImpl(this);
  };
  protoOf(CharsetImpl).e28 = function () {
    return new CharsetDecoderImpl(this);
  };
  function get_charset(_this__u8e3s4) {
    return _this__u8e3s4.f28_1;
  }
  function get_charset_0(_this__u8e3s4) {
    return _this__u8e3s4.g28_1;
  }
  function encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    var start = fromIndex;
    if (start >= toIndex)
      return new Int8Array(0);
    var dst = new Buffer();
    var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, dst);
    start = start + rc | 0;
    if (start === toIndex) {
      return readByteArray_0(dst);
    }
    encodeToImpl(_this__u8e3s4, dst, input, start, toIndex);
    return readByteArray_0(dst);
  }
  function CharsetEncoderImpl(charset) {
    CharsetEncoder.call(this, charset);
    this.k28_1 = charset;
  }
  protoOf(CharsetEncoderImpl).toString = function () {
    return 'CharsetEncoderImpl(' + 'charset=' + this.k28_1.toString() + ')';
  };
  protoOf(CharsetEncoderImpl).hashCode = function () {
    return this.k28_1.hashCode();
  };
  protoOf(CharsetEncoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetEncoderImpl))
      return false;
    if (!this.k28_1.equals(other.k28_1))
      return false;
    return true;
  };
  function CharsetDecoderImpl(charset) {
    CharsetDecoder.call(this, charset);
    this.m28_1 = charset;
  }
  protoOf(CharsetDecoderImpl).toString = function () {
    return 'CharsetDecoderImpl(' + 'charset=' + this.m28_1.toString() + ')';
  };
  protoOf(CharsetDecoderImpl).hashCode = function () {
    return this.m28_1.hashCode();
  };
  protoOf(CharsetDecoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetDecoderImpl))
      return false;
    if (!this.m28_1.equals(other.m28_1))
      return false;
    return true;
  };
  function Decoder(encoding, fatal) {
    fatal = fatal === VOID ? true : fatal;
    var tmp;
    try {
      tmp = toKtor(new TextDecoder(encoding, textDecoderOptions(fatal)));
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var cause = $p;
        tmp_0 = new TextDecoderFallback(encoding, fatal);
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function toKtor(_this__u8e3s4) {
    return new toKtor$1(_this__u8e3s4);
  }
  function textDecoderOptions(fatal) {
    fatal = fatal === VOID ? false : fatal;
    // Inline function 'kotlin.apply' call
    var this_0 = new Object();
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.with' call
    this_0.fatal = fatal;
    return this_0;
  }
  function toKtor$1($this_toKtor) {
    this.n28_1 = $this_toKtor;
  }
  protoOf(toKtor$1).h28 = function (buffer) {
    return this.n28_1.decode(buffer);
  };
  function get_ENCODING_ALIASES() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return ENCODING_ALIASES;
  }
  var ENCODING_ALIASES;
  function get_REPLACEMENT() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return REPLACEMENT;
  }
  var REPLACEMENT;
  function TextDecoderFallback(encoding, fatal) {
    this.o28_1 = fatal;
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var requestedEncoding = toString_1(trim(isCharSequence(encoding) ? encoding : THROW_CCE())).toLowerCase();
    // Inline function 'kotlin.check' call
    if (!get_ENCODING_ALIASES().j2(requestedEncoding)) {
      var message = encoding + ' is not supported.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
  }
  protoOf(TextDecoderFallback).h28 = function (buffer) {
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    var bytes = buffer instanceof Int8Array ? buffer : THROW_CCE();
    var inductionVariable = 0;
    var last = bytes.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'org.khronos.webgl.get' call
        // Inline function 'kotlin.js.asDynamic' call
        var byte = bytes[index];
        var point = toCodePoint(byte);
        if (point < 0) {
          // Inline function 'kotlin.check' call
          if (!!this.o28_1) {
            var message = 'Invalid character: ' + point;
            throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
          }
          writeFully_0(builder, get_REPLACEMENT());
          continue $l$loop;
        }
        if (point > 255) {
          builder.v18(toByte(point >> 8));
        }
        builder.v18(toByte(point & 255));
      }
       while (inductionVariable < last);
    return decodeToString_0(readByteArray_0(builder));
  };
  function toCodePoint(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    var value = _this__u8e3s4 & 255;
    if (isASCII(value)) {
      return value;
    }
    return get_WIN1252_TABLE()[value - 128 | 0];
  }
  function isASCII(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return 0 <= _this__u8e3s4 ? _this__u8e3s4 <= 127 : false;
  }
  var properties_initialized_TextDecoderFallback_js_kt_6rekzk;
  function _init_properties_TextDecoderFallback_js_kt__an7r6m() {
    var state = properties_initialized_TextDecoderFallback_js_kt_6rekzk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_TextDecoderFallback_js_kt_6rekzk = 0;
    try {
      ENCODING_ALIASES = setOf(['ansi_x3.4-1968', 'ascii', 'cp1252', 'cp819', 'csisolatin1', 'ibm819', 'iso-8859-1', 'iso-ir-100', 'iso8859-1', 'iso88591', 'iso_8859-1', 'iso_8859-1:1987', 'l1', 'latin1', 'us-ascii', 'windows-1252', 'x-cp1252']);
      // Inline function 'kotlin.byteArrayOf' call
      REPLACEMENT = new Int8Array([-17, -65, -67]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_TextDecoderFallback_js_kt_6rekzk = 2;
      staticInitializationFailure(reason);
    }
  }
  function readText_0(_this__u8e3s4, charset, max) {
    charset = charset === VOID ? Charsets$getInstance().n27_1 : charset;
    max = max === VOID ? 2147483647 : max;
    if (charset.equals(Charsets$getInstance().n27_1)) {
      if (max === 2147483647)
        return readString_1(_this__u8e3s4);
      _this__u8e3s4.e17(fromInt(max));
      var tmp0 = _this__u8e3s4.b17().d1();
      // Inline function 'kotlin.math.min' call
      var b = fromInt(max);
      var count = compare(tmp0, b) <= 0 ? tmp0 : b;
      return readString(_this__u8e3s4, count);
    }
    return decode(charset.e28(), _this__u8e3s4, max);
  }
  function get_DEVELOPMENT_MODE() {
    return false;
  }
  function ioDispatcher() {
    return Dispatchers$getInstance().c1l_1;
  }
  function encodeISO88591(input, fromIndex, toIndex, dst) {
    if (fromIndex >= toIndex)
      return 0;
    var inductionVariable = fromIndex;
    if (inductionVariable < toIndex)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(input, index);
        var character = Char$toInt_impl_972ymf(this_0);
        if (character > 255) {
          failedToMapError(character);
        }
        dst.v18(toByte(character));
      }
       while (inductionVariable < toIndex);
    return toIndex - fromIndex | 0;
  }
  function failedToMapError(ch) {
    throw new MalformedInputException('The character with unicode point ' + ch + " couldn't be mapped to ISO-8859-1 character");
  }
  function get_WIN1252_TABLE() {
    _init_properties_Win1252Table_kt__tl0v64();
    return WIN1252_TABLE;
  }
  var WIN1252_TABLE;
  var properties_initialized_Win1252Table_kt_pkmjoq;
  function _init_properties_Win1252Table_kt__tl0v64() {
    var state = properties_initialized_Win1252Table_kt_pkmjoq;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Win1252Table_kt_pkmjoq = 0;
    try {
      // Inline function 'kotlin.intArrayOf' call
      WIN1252_TABLE = new Int32Array([8364, -1, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, -1, 381, -1, -1, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, -1, 382, 376, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Win1252Table_kt_pkmjoq = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_Synchronized_kt_8bwsba;
  function DefaultPool(capacity) {
    this.v27_1 = capacity;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.v27_1;
    this.w27_1 = Array(size);
    this.x27_1 = 0;
  }
  protoOf(DefaultPool).y27 = function (instance) {
  };
  protoOf(DefaultPool).z27 = function (instance) {
    return instance;
  };
  protoOf(DefaultPool).a28 = function (instance) {
  };
  protoOf(DefaultPool).b28 = function () {
    if (this.x27_1 === 0)
      return this.u27();
    this.x27_1 = this.x27_1 - 1 | 0;
    var idx = this.x27_1;
    var instance = ensureNotNull(this.w27_1[idx]);
    this.w27_1[idx] = null;
    return this.z27(instance);
  };
  protoOf(DefaultPool).c28 = function (instance) {
    this.a28(instance);
    if (this.x27_1 === this.v27_1) {
      this.y27(instance);
    } else {
      var _unary__edvuaz = this.x27_1;
      this.x27_1 = _unary__edvuaz + 1 | 0;
      this.w27_1[_unary__edvuaz] = instance;
    }
  };
  protoOf(DefaultPool).y1d = function () {
    var inductionVariable = 0;
    var last = this.x27_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var instance = ensureNotNull(this.w27_1[i]);
        this.w27_1[i] = null;
        this.y27(instance);
      }
       while (inductionVariable < last);
    this.x27_1 = 0;
  };
  //region block: post-declaration
  protoOf(ByteChannel$Slot$Read).n1v = resume;
  protoOf(ByteChannel$Slot$Read).o1v = resume_0;
  protoOf(ByteChannel$Slot$Write).n1v = resume;
  protoOf(ByteChannel$Slot$Write).o1v = resume_0;
  protoOf(ByteChannel).v1x = awaitContent$default;
  protoOf(ByteReadChannel$Companion$Empty$1).v1x = awaitContent$default;
  protoOf(CountedByteReadChannel).v1x = awaitContent$default;
  protoOf(SourceByteReadChannel).v1x = awaitContent$default;
  protoOf(DefaultPool).g4 = close;
  protoOf(NoPoolImpl).g4 = close;
  //endregion
  //region block: init
  ByteChannel$Slot$Empty$instance = new ByteChannel$Slot$Empty();
  ByteChannel$Slot$static_init_state = 1;
  ByteReadChannel$static_init_state = 1;
  properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 1;
  CloseToken$Companion$instance = new CloseToken$Companion();
  properties_initialized_CloseToken_kt_lgg8zn = 1;
  LineEnding$static_init_state = 1;
  LineEndingMode$static_init_state = 1;
  properties_initialized_ByteReadPacket_kt_hw4st4 = 1;
  properties_initialized_ByteArrayPool_kt_td6pfh = 1;
  Charset$Companion$instance = new Charset$Companion();
  properties_initialized_TextDecoderFallback_js_kt_6rekzk = 1;
  properties_initialized_Win1252Table_kt_pkmjoq = 1;
  properties_initialized_Synchronized_kt_8bwsba = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = LineEndingMode$plus_impl_99mmfn;
  _.$_$.b = Charsets$getInstance;
  _.$_$.c = ByteReadChannel$Companion$getInstance;
  _.$_$.d = LineEndingMode$Companion$getInstance;
  _.$_$.e = copyTo;
  _.$_$.f = copyTo_0;
  _.$_$.g = readAvailable;
  _.$_$.h = readBuffer;
  _.$_$.i = readLineStrictTo;
  _.$_$.j = readPacket;
  _.$_$.k = readUntil;
  _.$_$.l = skipIfFound;
  _.$_$.m = toByteArray;
  _.$_$.n = writeFully;
  _.$_$.o = writePacket;
  _.$_$.p = MalformedInputException;
  _.$_$.q = decode;
  _.$_$.r = encode;
  _.$_$.s = forName;
  _.$_$.t = get_name;
  _.$_$.u = BytePacketBuilder;
  _.$_$.v = ByteReadPacket;
  _.$_$.w = build;
  _.$_$.x = canRead;
  _.$_$.y = readText_0;
  _.$_$.z = get_remaining;
  _.$_$.a1 = get_size;
  _.$_$.b1 = takeWhile;
  _.$_$.c1 = toByteArray_0;
  _.$_$.d1 = writeFully_0;
  _.$_$.e1 = writeText;
  _.$_$.f1 = get_ByteArrayPool;
  _.$_$.g1 = DefaultPool;
  _.$_$.h1 = NoPoolImpl;
  _.$_$.i1 = ByteChannel;
  _.$_$.j1 = ByteReadChannel;
  _.$_$.k1 = ByteReadChannel_1;
  _.$_$.l1 = ClosedByteChannelException;
  _.$_$.m1 = WriterScope;
  _.$_$.n1 = attachJob;
  _.$_$.o1 = attachWriterJob;
  _.$_$.p1 = cancel_0;
  _.$_$.q1 = close_0;
  _.$_$.r1 = counted;
  _.$_$.s1 = invokeOnCompletion;
  _.$_$.t1 = ioDispatcher;
  _.$_$.u1 = readText;
  _.$_$.v1 = rethrowCloseCauseIfNeeded;
  _.$_$.w1 = writer_0;
  _.$_$.x1 = writer;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-io.js.map
