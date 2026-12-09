(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-io-kotlinx-io-bytestring.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-io-kotlinx-io-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-io-kotlinx-io-core'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-io-kotlinx-io-core'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'kotlinx-io-kotlinx-io-core'.");
    }
    globalThis['kotlinx-io-kotlinx-io-core'] = factory(typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined' ? {} : globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-io-kotlinx-io-bytestring']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.m4;
  var Long = kotlin_kotlin.$_$.lf;
  var compare = kotlin_kotlin.$_$.i9;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.f4;
  var subtract = kotlin_kotlin.$_$.y9;
  var Unit$instance = kotlin_kotlin.$_$.u2;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.tb;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.g;
  var charArrayOf = kotlin_kotlin.$_$.ea;
  var staticInitializationFailure = kotlin_kotlin.$_$.b9;
  var protoOf = kotlin_kotlin.$_$.sb;
  var equalsLong = kotlin_kotlin.$_$.n9;
  var toString = kotlin_kotlin.$_$.wb;
  var toShort = kotlin_kotlin.$_$.vb;
  var add = kotlin_kotlin.$_$.f9;
  var ensureNotNull = kotlin_kotlin.$_$.ig;
  var fromInt = kotlin_kotlin.$_$.o9;
  var convertToInt = kotlin_kotlin.$_$.k9;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.t3;
  var initMetadataForClass = kotlin_kotlin.$_$.ta;
  var VOID = kotlin_kotlin.$_$.c;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.j4;
  var UnsafeByteStringOperations$instance = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.a;
  var AutoCloseable = kotlin_kotlin.$_$.ze;
  var objectCreate = kotlin_kotlin.$_$.rb;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ua;
  var arrayCopy = kotlin_kotlin.$_$.o5;
  var toByte = kotlin_kotlin.$_$.ub;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$_0 = kotlin_kotlin.$_$.d4;
  var initMetadataForObject = kotlin_kotlin.$_$.za;
  var initMetadataForInterface = kotlin_kotlin.$_$.xa;
  var multiply = kotlin_kotlin.$_$.s9;
  var charCodeAt = kotlin_kotlin.$_$.ga;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.m;
  var charArray = kotlin_kotlin.$_$.fa;
  var numberToChar = kotlin_kotlin.$_$.qb;
  var concatToString = kotlin_kotlin.$_$.wc;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.y3;
  var captureStack = kotlin_kotlin.$_$.da;
  var Exception$Exception_init_$Init$_0 = kotlin_kotlin.$_$.z3;
  var Exception$Exception_init_$Init$_1 = kotlin_kotlin.$_$.b4;
  var Exception = kotlin_kotlin.$_$.if;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(Source, 'Source', VOID, VOID, [AutoCloseable]);
  function write$default(source, startIndex, endIndex, $super) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? source.length : endIndex;
    var tmp;
    if ($super === VOID) {
      this.l18(source, startIndex, endIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.l18.call(this, source, startIndex, endIndex);
    }
    return tmp;
  }
  initMetadataForInterface(Sink, 'Sink', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(Buffer, 'Buffer', Buffer, VOID, [Source, Sink]);
  initMetadataForClass(PeekSource, 'PeekSource', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(RealSource, 'RealSource', VOID, VOID, [Source]);
  initMetadataForCompanion(Segment$Companion);
  initMetadataForClass(Segment, 'Segment');
  initMetadataForClass(SegmentCopyTracker, 'SegmentCopyTracker');
  initMetadataForObject(AlwaysSharedCopyTracker, 'AlwaysSharedCopyTracker', VOID, SegmentCopyTracker);
  initMetadataForObject(UnsafeBufferOperations, 'UnsafeBufferOperations');
  initMetadataForClass(SegmentReadContextImpl$1);
  initMetadataForClass(SegmentWriteContextImpl$1);
  initMetadataForClass(BufferIterationContextImpl$1);
  initMetadataForClass(IOException, 'IOException', IOException$IOException_init_$Create$, Exception);
  initMetadataForClass(EOFException, 'EOFException', EOFException$EOFException_init_$Create$, IOException);
  initMetadataForObject(SegmentPool, 'SegmentPool');
  //endregion
  function get_HEX_DIGIT_CHARS() {
    _init_properties__Util_kt__g8tcl9();
    return HEX_DIGIT_CHARS;
  }
  var HEX_DIGIT_CHARS;
  function checkBounds(size, startIndex, endIndex) {
    _init_properties__Util_kt__g8tcl9();
    if (compare(startIndex, new Long(0, 0)) < 0 || compare(endIndex, size) > 0) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') must be within the range [0..size(' + size.toString() + '))');
    }
    if (compare(startIndex, endIndex) > 0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('startIndex (' + startIndex.toString() + ') > endIndex (' + endIndex.toString() + ')');
    }
  }
  function checkOffsetAndCount(size, offset, byteCount) {
    _init_properties__Util_kt__g8tcl9();
    if (compare(offset, new Long(0, 0)) < 0 || compare(offset, size) > 0 || compare(subtract(size, offset), byteCount) < 0 || compare(byteCount, new Long(0, 0)) < 0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('offset (' + offset.toString() + ') and byteCount (' + byteCount.toString() + ') are not within the range [0..size(' + size.toString() + '))');
    }
  }
  var properties_initialized__Util_kt_67kc5b;
  function _init_properties__Util_kt__g8tcl9() {
    var state = properties_initialized__Util_kt_67kc5b;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized__Util_kt_67kc5b = 0;
    try {
      // Inline function 'kotlin.charArrayOf' call
      HEX_DIGIT_CHARS = charArrayOf([Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(49), Char$__init__impl__fq95zl(50), Char$__init__impl__fq95zl(51), Char$__init__impl__fq95zl(52), Char$__init__impl__fq95zl(53), Char$__init__impl__fq95zl(54), Char$__init__impl__fq95zl(55), Char$__init__impl__fq95zl(56), Char$__init__impl__fq95zl(57), Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(98), Char$__init__impl__fq95zl(99), Char$__init__impl__fq95zl(100), Char$__init__impl__fq95zl(101), Char$__init__impl__fq95zl(102)]);
    } catch ($p) {
      var reason = $p;
      properties_initialized__Util_kt_67kc5b = 2;
      staticInitializationFailure(reason);
    }
  }
  function Buffer$throwEof($this, byteCount) {
    throw EOFException$EOFException_init_$Create$_0("Buffer doesn't contain required number of bytes (size: " + $this.d1().toString() + ', required: ' + byteCount.toString() + ')');
  }
  function Buffer() {
    this.y16_1 = null;
    this.z16_1 = null;
    this.a17_1 = new Long(0, 0);
  }
  protoOf(Buffer).d1 = function () {
    return this.a17_1;
  };
  protoOf(Buffer).b17 = function () {
    return this;
  };
  protoOf(Buffer).c17 = function () {
    return equalsLong(this.d1(), new Long(0, 0));
  };
  protoOf(Buffer).d17 = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (compare(this.d1(), byteCount) < 0) {
      throw EOFException$EOFException_init_$Create$_0("Buffer doesn't contain required number of bytes (size: " + this.d1().toString() + ', required: ' + byteCount.toString() + ')');
    }
  };
  protoOf(Buffer).e17 = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount: ' + byteCount.toString() + ' < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return compare(this.d1(), byteCount) >= 0;
  };
  protoOf(Buffer).f17 = function () {
    var tmp0_elvis_lhs = this.y16_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, new Long(1, 0));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.d1();
    if (segmentSize === 0) {
      this.n17();
      return this.f17();
    }
    var v = segment.o17();
    this.a17_1 = subtract(this.a17_1, new Long(1, 0));
    if (segmentSize === 1) {
      this.n17();
    }
    return v;
  };
  protoOf(Buffer).p17 = function () {
    var tmp0_elvis_lhs = this.y16_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, new Long(2, 0));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.d1();
    if (segmentSize < 2) {
      this.d17(new Long(2, 0));
      if (segmentSize === 0) {
        this.n17();
        return this.p17();
      }
      // Inline function 'kotlinx.io.and' call
      var tmp_0 = (this.f17() & 255) << 8;
      // Inline function 'kotlinx.io.and' call
      var tmp$ret$1 = this.f17() & 255;
      return toShort(tmp_0 | tmp$ret$1);
    }
    var v = segment.q17();
    this.a17_1 = subtract(this.a17_1, new Long(2, 0));
    if (segmentSize === 2) {
      this.n17();
    }
    return v;
  };
  protoOf(Buffer).r17 = function () {
    return Unit$instance;
  };
  protoOf(Buffer).s17 = function (out, startIndex, endIndex) {
    checkBounds(this.d1(), startIndex, endIndex);
    if (equalsLong(startIndex, endIndex))
      return Unit$instance;
    var currentOffset = startIndex;
    var remainingByteCount = subtract(endIndex, startIndex);
    out.a17_1 = add(out.a17_1, remainingByteCount);
    var s = this.y16_1;
    while (compare(currentOffset, fromInt(ensureNotNull(s).i17_1 - s.h17_1 | 0)) >= 0) {
      currentOffset = subtract(currentOffset, fromInt(s.i17_1 - s.h17_1 | 0));
      s = s.l17_1;
    }
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      var copy = ensureNotNull(s).t17();
      copy.h17_1 = copy.h17_1 + convertToInt(currentOffset) | 0;
      var tmp0 = copy.h17_1 + convertToInt(remainingByteCount) | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = copy.i17_1;
      copy.i17_1 = Math.min(tmp0, b);
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (out.y16_1 == null) {
        out.y16_1 = copy;
        out.z16_1 = copy;
      } else if (false) {
        out.z16_1 = ensureNotNull(out.z16_1).u17(copy).v17();
        if (ensureNotNull(out.z16_1).m17_1 == null) {
          out.y16_1 = out.z16_1;
        }
      } else {
        out.z16_1 = ensureNotNull(out.z16_1).u17(copy);
      }
      remainingByteCount = subtract(remainingByteCount, fromInt(copy.i17_1 - copy.h17_1 | 0));
      currentOffset = new Long(0, 0);
      s = s.l17_1;
    }
  };
  protoOf(Buffer).w17 = function () {
    var result = this.d1();
    if (equalsLong(result, new Long(0, 0)))
      return new Long(0, 0);
    var tail = ensureNotNull(this.z16_1);
    if (tail.i17_1 < 8192 && tail.k17_1) {
      result = subtract(result, fromInt(tail.i17_1 - tail.h17_1 | 0));
    }
    return result;
  };
  protoOf(Buffer).x17 = function (position) {
    if (compare(position, new Long(0, 0)) < 0 || compare(position, this.d1()) >= 0) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('position (' + position.toString() + ') is not within the range [0..size(' + this.d1().toString() + '))');
    }
    if (equalsLong(position, new Long(0, 0))) {
      return ensureNotNull(this.y16_1).y17(0);
    }
    $l$block_1: {
      // Inline function 'kotlinx.io.seek' call
      if (this.y16_1 == null) {
        var offset = new Long(-1, -1);
        return ensureNotNull(null).y17(convertToInt(subtract(position, offset)));
      }
      if (compare(subtract(this.d1(), position), position) < 0) {
        var s = this.z16_1;
        var offset_0 = this.d1();
        $l$loop: while (!(s == null) && compare(offset_0, position) > 0) {
          offset_0 = subtract(offset_0, fromInt(s.i17_1 - s.h17_1 | 0));
          if (compare(offset_0, position) <= 0)
            break $l$loop;
          s = s.m17_1;
        }
        var tmp0 = s;
        var offset_1 = offset_0;
        return ensureNotNull(tmp0).y17(convertToInt(subtract(position, offset_1)));
      } else {
        var s_0 = this.y16_1;
        var offset_2 = new Long(0, 0);
        $l$loop_0: while (!(s_0 == null)) {
          var tmp0_0 = offset_2;
          // Inline function 'kotlin.Long.plus' call
          var other = s_0.i17_1 - s_0.h17_1 | 0;
          var nextOffset = add(tmp0_0, fromInt(other));
          if (compare(nextOffset, position) > 0)
            break $l$loop_0;
          s_0 = s_0.l17_1;
          offset_2 = nextOffset;
        }
        var tmp0_1 = s_0;
        var offset_3 = offset_2;
        return ensureNotNull(tmp0_1).y17(convertToInt(subtract(position, offset_3)));
      }
    }
  };
  protoOf(Buffer).v2 = function () {
    return this.z17(this.d1());
  };
  protoOf(Buffer).z17 = function (byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var remainingByteCount = byteCount;
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      var tmp0_elvis_lhs = this.y16_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        throw EOFException$EOFException_init_$Create$_0('Buffer exhausted before skipping ' + byteCount.toString() + ' bytes.');
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var head = tmp;
      var tmp0 = remainingByteCount;
      // Inline function 'kotlinx.io.minOf' call
      var b = head.i17_1 - head.h17_1 | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = fromInt(b);
      var tmp$ret$3 = compare(tmp0, b_0) <= 0 ? tmp0 : b_0;
      var toSkip = convertToInt(tmp$ret$3);
      this.a17_1 = subtract(this.a17_1, fromInt(toSkip));
      remainingByteCount = subtract(remainingByteCount, fromInt(toSkip));
      head.h17_1 = head.h17_1 + toSkip | 0;
      if (head.h17_1 === head.i17_1) {
        this.n17();
      }
    }
  };
  protoOf(Buffer).a18 = function (sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var tmp0_elvis_lhs = this.y16_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = s.d1();
    var toCopy = Math.min(tmp0, b);
    s.b18(sink, startIndex, startIndex + toCopy | 0);
    this.a17_1 = subtract(this.a17_1, fromInt(toCopy));
    if (isEmpty(s)) {
      this.n17();
    }
    return toCopy;
  };
  protoOf(Buffer).c18 = function (sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (equalsLong(this.d1(), new Long(0, 0)))
      return new Long(-1, -1);
    var bytesWritten = compare(byteCount, this.d1()) > 0 ? this.d1() : byteCount;
    sink.d18(this, bytesWritten);
    return bytesWritten;
  };
  protoOf(Buffer).e18 = function (sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (compare(this.d1(), byteCount) < 0) {
      sink.d18(this, this.d1());
      throw EOFException$EOFException_init_$Create$_0('Buffer exhausted before writing ' + byteCount.toString() + ' bytes. Only ' + this.d1().toString() + ' bytes were written.');
    }
    sink.d18(this, byteCount);
  };
  protoOf(Buffer).f18 = function (sink) {
    var byteCount = this.d1();
    if (compare(byteCount, new Long(0, 0)) > 0) {
      sink.d18(this, byteCount);
    }
    return byteCount;
  };
  protoOf(Buffer).g18 = function () {
    return buffered(new PeekSource(this));
  };
  protoOf(Buffer).h18 = function (minimumCapacity) {
    // Inline function 'kotlin.require' call
    if (!(minimumCapacity >= 1 && minimumCapacity <= 8192)) {
      var message = 'unexpected capacity (' + minimumCapacity + '), should be in range [1, ' + 8192 + ']';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (this.z16_1 == null) {
      var result = SegmentPool$instance.k18();
      this.y16_1 = result;
      this.z16_1 = result;
      return result;
    }
    var t = ensureNotNull(this.z16_1);
    if ((t.i17_1 + minimumCapacity | 0) > 8192 || !t.k17_1) {
      var newTail = t.u17(SegmentPool$instance.k18());
      this.z16_1 = newTail;
      return newTail;
    }
    return t;
  };
  protoOf(Buffer).l18 = function (source, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = source.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var currentOffset = startIndex;
    while (currentOffset < endIndex) {
      var tail = this.h18(1);
      var tmp0 = endIndex - currentOffset | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = tail.m18();
      var toCopy = Math.min(tmp0, b);
      tail.n18(source, currentOffset, currentOffset + toCopy | 0);
      currentOffset = currentOffset + toCopy | 0;
    }
    var tmp0_0 = this.a17_1;
    // Inline function 'kotlin.Long.plus' call
    var other = endIndex - startIndex | 0;
    this.a17_1 = add(tmp0_0, fromInt(other));
  };
  protoOf(Buffer).p18 = function (source, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var remainingByteCount = byteCount;
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      var read = source.c18(this, remainingByteCount);
      if (equalsLong(read, new Long(-1, -1))) {
        throw EOFException$EOFException_init_$Create$_0('Source exhausted before reading ' + byteCount.toString() + ' bytes. ' + ('Only ' + subtract(byteCount, remainingByteCount).toString() + ' were read.'));
      }
      remainingByteCount = subtract(remainingByteCount, read);
    }
  };
  protoOf(Buffer).d18 = function (source, byteCount) {
    // Inline function 'kotlin.require' call
    if (!!(source === this)) {
      var message = 'source == this';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    checkOffsetAndCount(source.a17_1, new Long(0, 0), byteCount);
    var remainingByteCount = byteCount;
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      if (compare(remainingByteCount, fromInt(ensureNotNull(source.y16_1).d1())) < 0) {
        var tail = this.z16_1;
        var tmp;
        if (!(tail == null) && tail.k17_1) {
          var tmp0 = remainingByteCount;
          // Inline function 'kotlin.Long.plus' call
          var other = tail.i17_1;
          var tmp0_0 = add(tmp0, fromInt(other));
          // Inline function 'kotlin.Long.minus' call
          var other_0 = tail.q18() ? 0 : tail.h17_1;
          var tmp$ret$3 = subtract(tmp0_0, fromInt(other_0));
          tmp = compare(tmp$ret$3, new Long(8192, 0)) <= 0;
        } else {
          tmp = false;
        }
        if (tmp) {
          ensureNotNull(source.y16_1).s18(tail, convertToInt(remainingByteCount));
          source.a17_1 = subtract(source.a17_1, remainingByteCount);
          this.a17_1 = add(this.a17_1, remainingByteCount);
          return Unit$instance;
        } else {
          source.y16_1 = ensureNotNull(source.y16_1).r18(convertToInt(remainingByteCount));
        }
      }
      var segmentToMove = ensureNotNull(source.y16_1);
      var movedByteCount = fromInt(segmentToMove.d1());
      source.y16_1 = segmentToMove.t18();
      if (source.y16_1 == null) {
        source.z16_1 = null;
      }
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (this.y16_1 == null) {
        this.y16_1 = segmentToMove;
        this.z16_1 = segmentToMove;
      } else if (true) {
        this.z16_1 = ensureNotNull(this.z16_1).u17(segmentToMove).v17();
        if (ensureNotNull(this.z16_1).m17_1 == null) {
          this.y16_1 = this.z16_1;
        }
      } else {
        this.z16_1 = ensureNotNull(this.z16_1).u17(segmentToMove);
      }
      source.a17_1 = subtract(source.a17_1, movedByteCount);
      this.a17_1 = add(this.a17_1, movedByteCount);
      remainingByteCount = subtract(remainingByteCount, movedByteCount);
    }
  };
  protoOf(Buffer).u18 = function (source) {
    var totalBytesRead = new Long(0, 0);
    $l$loop: while (true) {
      var readCount = source.c18(this, new Long(8192, 0));
      if (equalsLong(readCount, new Long(-1, -1)))
        break $l$loop;
      totalBytesRead = add(totalBytesRead, readCount);
    }
    return totalBytesRead;
  };
  protoOf(Buffer).v18 = function (byte) {
    this.h18(1).w18(byte);
    this.a17_1 = add(this.a17_1, new Long(1, 0));
  };
  protoOf(Buffer).x18 = function (short) {
    this.h18(2).y18(short);
    this.a17_1 = add(this.a17_1, new Long(2, 0));
  };
  protoOf(Buffer).g4 = function () {
    return Unit$instance;
  };
  protoOf(Buffer).toString = function () {
    if (equalsLong(this.d1(), new Long(0, 0)))
      return 'Buffer(size=0)';
    var maxPrintableBytes = 64;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.d1();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(maxPrintableBytes);
    var tmp$ret$0 = compare(a, b) <= 0 ? a : b;
    var len = convertToInt(tmp$ret$0);
    var builder = StringBuilder$StringBuilder_init_$Create$(imul(len, 2) + (compare(this.d1(), fromInt(maxPrintableBytes)) > 0 ? 1 : 0) | 0);
    var bytesWritten = 0;
    // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
    var curr = this.y16_1;
    while (!(curr == null)) {
      var tmp0 = get_SegmentReadContextImpl();
      var segment = curr;
      var idx = 0;
      while (bytesWritten < len && idx < segment.d1()) {
        var _unary__edvuaz = idx;
        idx = _unary__edvuaz + 1 | 0;
        var b_0 = tmp0.z18(segment, _unary__edvuaz);
        bytesWritten = bytesWritten + 1 | 0;
        var tmp = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.shr' call
        var tmp$ret$4 = b_0 >> 4;
        var tmp_0 = builder.s(tmp[tmp$ret$4 & 15]);
        var tmp_1 = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.and' call
        var tmp$ret$5 = b_0 & 15;
        tmp_0.s(tmp_1[tmp$ret$5]);
      }
      curr = curr.l17_1;
    }
    if (compare(this.d1(), fromInt(maxPrintableBytes)) > 0) {
      builder.s(Char$__init__impl__fq95zl(8230));
    }
    return 'Buffer(size=' + this.d1().toString() + ' hex=' + builder.toString() + ')';
  };
  protoOf(Buffer).n17 = function () {
    var oldHead = ensureNotNull(this.y16_1);
    var nextHead = oldHead.l17_1;
    this.y16_1 = nextHead;
    if (nextHead == null) {
      this.z16_1 = null;
    } else {
      nextHead.m17_1 = null;
    }
    oldHead.l17_1 = null;
    SegmentPool$instance.a19(oldHead);
  };
  protoOf(Buffer).b19 = function () {
    var oldTail = ensureNotNull(this.z16_1);
    var newTail = oldTail.m17_1;
    this.z16_1 = newTail;
    if (newTail == null) {
      this.y16_1 = null;
    } else {
      newTail.l17_1 = null;
    }
    oldTail.m17_1 = null;
    SegmentPool$instance.a19(oldTail);
  };
  function indexOf(_this__u8e3s4, byte, startIndex, endIndex) {
    startIndex = startIndex === VOID ? new Long(0, 0) : startIndex;
    endIndex = endIndex === VOID ? _this__u8e3s4.d1() : endIndex;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = _this__u8e3s4.d1();
    var endOffset = compare(endIndex, b) <= 0 ? endIndex : b;
    checkBounds(_this__u8e3s4.d1(), startIndex, endOffset);
    if (equalsLong(startIndex, endOffset))
      return new Long(-1, -1);
    $l$block_1: {
      // Inline function 'kotlinx.io.seek' call
      if (_this__u8e3s4.y16_1 == null) {
        var o = new Long(-1, -1);
        if (equalsLong(o, new Long(-1, -1))) {
          return new Long(-1, -1);
        }
        var segment = null;
        var offset = o;
        do {
          // Inline function 'kotlin.check' call
          if (!(compare(endOffset, offset) > 0)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment);
          var tmp = segment;
          var tmp0 = subtract(startIndex, offset);
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_0 = new Long(0, 0);
          var tmp$ret$4 = compare(tmp0, b_0) >= 0 ? tmp0 : b_0;
          var tmp_0 = convertToInt(tmp$ret$4);
          var tmp0_0 = fromInt(segment.d1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_1 = subtract(endOffset, offset);
          var tmp$ret$5 = compare(tmp0_0, b_1) <= 0 ? tmp0_0 : b_1;
          var idx = indexOf_0(tmp, byte, tmp_0, convertToInt(tmp$ret$5));
          if (!(idx === -1)) {
            return add(offset, fromInt(idx));
          }
          var tmp0_1 = offset;
          // Inline function 'kotlin.Long.plus' call
          var other = segment.d1();
          offset = add(tmp0_1, fromInt(other));
          segment = segment.l17_1;
        }
         while (!(segment == null) && compare(offset, endOffset) < 0);
        return new Long(-1, -1);
      }
      if (compare(subtract(_this__u8e3s4.d1(), startIndex), startIndex) < 0) {
        var s = _this__u8e3s4.z16_1;
        var offset_0 = _this__u8e3s4.d1();
        $l$loop: while (!(s == null) && compare(offset_0, startIndex) > 0) {
          offset_0 = subtract(offset_0, fromInt(s.i17_1 - s.h17_1 | 0));
          if (compare(offset_0, startIndex) <= 0)
            break $l$loop;
          s = s.m17_1;
        }
        var tmp0_2 = s;
        var o_0 = offset_0;
        if (equalsLong(o_0, new Long(-1, -1))) {
          return new Long(-1, -1);
        }
        var segment_0 = tmp0_2;
        var offset_1 = o_0;
        do {
          // Inline function 'kotlin.check' call
          if (!(compare(endOffset, offset_1) > 0)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment_0);
          var tmp_1 = segment_0;
          var tmp0_3 = subtract(startIndex, offset_1);
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_2 = new Long(0, 0);
          var tmp$ret$9 = compare(tmp0_3, b_2) >= 0 ? tmp0_3 : b_2;
          var tmp_2 = convertToInt(tmp$ret$9);
          var tmp0_4 = fromInt(segment_0.d1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_3 = subtract(endOffset, offset_1);
          var tmp$ret$10 = compare(tmp0_4, b_3) <= 0 ? tmp0_4 : b_3;
          var idx_0 = indexOf_0(tmp_1, byte, tmp_2, convertToInt(tmp$ret$10));
          if (!(idx_0 === -1)) {
            return add(offset_1, fromInt(idx_0));
          }
          var tmp0_5 = offset_1;
          // Inline function 'kotlin.Long.plus' call
          var other_0 = segment_0.d1();
          offset_1 = add(tmp0_5, fromInt(other_0));
          segment_0 = segment_0.l17_1;
        }
         while (!(segment_0 == null) && compare(offset_1, endOffset) < 0);
        return new Long(-1, -1);
      } else {
        var s_0 = _this__u8e3s4.y16_1;
        var offset_2 = new Long(0, 0);
        $l$loop_0: while (!(s_0 == null)) {
          var tmp0_6 = offset_2;
          // Inline function 'kotlin.Long.plus' call
          var other_1 = s_0.i17_1 - s_0.h17_1 | 0;
          var nextOffset = add(tmp0_6, fromInt(other_1));
          if (compare(nextOffset, startIndex) > 0)
            break $l$loop_0;
          s_0 = s_0.l17_1;
          offset_2 = nextOffset;
        }
        var tmp0_7 = s_0;
        var o_1 = offset_2;
        if (equalsLong(o_1, new Long(-1, -1))) {
          return new Long(-1, -1);
        }
        var segment_1 = tmp0_7;
        var offset_3 = o_1;
        do {
          // Inline function 'kotlin.check' call
          if (!(compare(endOffset, offset_3) > 0)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment_1);
          var tmp_3 = segment_1;
          var tmp0_8 = subtract(startIndex, offset_3);
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_4 = new Long(0, 0);
          var tmp$ret$15 = compare(tmp0_8, b_4) >= 0 ? tmp0_8 : b_4;
          var tmp_4 = convertToInt(tmp$ret$15);
          var tmp0_9 = fromInt(segment_1.d1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_5 = subtract(endOffset, offset_3);
          var tmp$ret$16 = compare(tmp0_9, b_5) <= 0 ? tmp0_9 : b_5;
          var idx_1 = indexOf_0(tmp_3, byte, tmp_4, convertToInt(tmp$ret$16));
          if (!(idx_1 === -1)) {
            return add(offset_3, fromInt(idx_1));
          }
          var tmp0_10 = offset_3;
          // Inline function 'kotlin.Long.plus' call
          var other_2 = segment_1.d1();
          offset_3 = add(tmp0_10, fromInt(other_2));
          segment_1 = segment_1.l17_1;
        }
         while (!(segment_1 == null) && compare(offset_3, endOffset) < 0);
        return new Long(-1, -1);
      }
    }
  }
  function readByteString(_this__u8e3s4, byteCount) {
    return UnsafeByteStringOperations$instance.x16(readByteArray_0(_this__u8e3s4, byteCount));
  }
  function buffered(_this__u8e3s4) {
    return new RealSource(_this__u8e3s4);
  }
  function PeekSource(upstream) {
    this.c19_1 = upstream;
    this.d19_1 = this.c19_1.b17();
    this.e19_1 = this.d19_1.y16_1;
    var tmp0_safe_receiver = this.d19_1.y16_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.h17_1;
    this.f19_1 = tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
    this.g19_1 = false;
    this.h19_1 = new Long(0, 0);
  }
  protoOf(PeekSource).c18 = function (sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!!this.g19_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message_0 = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.check' call
    if (!(this.e19_1 == null || (this.e19_1 === this.d19_1.y16_1 && this.f19_1 === ensureNotNull(this.d19_1.y16_1).h17_1))) {
      var message_1 = 'Peek source is invalid because upstream source was used';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
    }
    if (equalsLong(byteCount, new Long(0, 0)))
      return new Long(0, 0);
    // Inline function 'kotlin.Long.plus' call
    var this_0 = this.h19_1;
    var tmp$ret$7 = add(this_0, fromInt(1));
    if (!this.c19_1.e17(tmp$ret$7))
      return new Long(-1, -1);
    if (this.e19_1 == null && !(this.d19_1.y16_1 == null)) {
      this.e19_1 = this.d19_1.y16_1;
      this.f19_1 = ensureNotNull(this.d19_1.y16_1).h17_1;
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = subtract(this.d19_1.d1(), this.h19_1);
    var toCopy = compare(byteCount, b) <= 0 ? byteCount : b;
    this.d19_1.s17(sink, this.h19_1, add(this.h19_1, toCopy));
    this.h19_1 = add(this.h19_1, toCopy);
    return toCopy;
  };
  protoOf(PeekSource).g4 = function () {
    this.g19_1 = true;
  };
  function RealSource(source) {
    this.i19_1 = source;
    this.j19_1 = false;
    this.k19_1 = new Buffer();
  }
  protoOf(RealSource).b17 = function () {
    return this.k19_1;
  };
  protoOf(RealSource).c18 = function (sink, byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.j19_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    if (equalsLong(this.k19_1.d1(), new Long(0, 0))) {
      var read = this.i19_1.c18(this.k19_1, new Long(8192, 0));
      if (equalsLong(read, new Long(-1, -1)))
        return new Long(-1, -1);
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.k19_1.d1();
    var toRead = compare(byteCount, b) <= 0 ? byteCount : b;
    return this.k19_1.c18(sink, toRead);
  };
  protoOf(RealSource).c17 = function () {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.j19_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return this.k19_1.c17() && equalsLong(this.i19_1.c18(this.k19_1, new Long(8192, 0)), new Long(-1, -1));
  };
  protoOf(RealSource).d17 = function (byteCount) {
    if (!this.e17(byteCount))
      throw EOFException$EOFException_init_$Create$_0("Source doesn't contain required number of bytes (" + byteCount.toString() + ').');
  };
  protoOf(RealSource).e17 = function (byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.j19_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    while (compare(this.k19_1.d1(), byteCount) < 0) {
      if (equalsLong(this.i19_1.c18(this.k19_1, new Long(8192, 0)), new Long(-1, -1)))
        return false;
    }
    return true;
  };
  protoOf(RealSource).f17 = function () {
    this.d17(new Long(1, 0));
    return this.k19_1.f17();
  };
  protoOf(RealSource).a18 = function (sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    if (equalsLong(this.k19_1.d1(), new Long(0, 0))) {
      var read = this.i19_1.c18(this.k19_1, new Long(8192, 0));
      if (equalsLong(read, new Long(-1, -1)))
        return -1;
    }
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.k19_1.d1();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(tmp0);
    var tmp$ret$1 = compare(a, b) <= 0 ? a : b;
    var toRead = convertToInt(tmp$ret$1);
    return this.k19_1.a18(sink, startIndex, startIndex + toRead | 0);
  };
  protoOf(RealSource).e18 = function (sink, byteCount) {
    try {
      this.d17(byteCount);
    } catch ($p) {
      if ($p instanceof EOFException) {
        var e = $p;
        sink.d18(this.k19_1, this.k19_1.d1());
        throw e;
      } else {
        throw $p;
      }
    }
    this.k19_1.e18(sink, byteCount);
  };
  protoOf(RealSource).f18 = function (sink) {
    var totalBytesWritten = new Long(0, 0);
    while (!equalsLong(this.i19_1.c18(this.k19_1, new Long(8192, 0)), new Long(-1, -1))) {
      var emitByteCount = this.k19_1.w17();
      if (compare(emitByteCount, new Long(0, 0)) > 0) {
        totalBytesWritten = add(totalBytesWritten, emitByteCount);
        sink.d18(this.k19_1, emitByteCount);
      }
    }
    if (compare(this.k19_1.d1(), new Long(0, 0)) > 0) {
      totalBytesWritten = add(totalBytesWritten, this.k19_1.d1());
      sink.d18(this.k19_1, this.k19_1.d1());
    }
    return totalBytesWritten;
  };
  protoOf(RealSource).p17 = function () {
    this.d17(new Long(2, 0));
    return this.k19_1.p17();
  };
  protoOf(RealSource).g18 = function () {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.j19_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return buffered(new PeekSource(this));
  };
  protoOf(RealSource).g4 = function () {
    if (this.j19_1)
      return Unit$instance;
    this.j19_1 = true;
    this.i19_1.g4();
    this.k19_1.v2();
  };
  protoOf(RealSource).toString = function () {
    return 'buffered(' + toString(this.i19_1) + ')';
  };
  var Segment$Companion$instance;
  function Segment$Segment_init_$Init$($this) {
    Segment.call($this);
    $this.g17_1 = new Int8Array(8192);
    $this.k17_1 = true;
    $this.j17_1 = null;
    return $this;
  }
  function Segment$Segment_init_$Create$() {
    return Segment$Segment_init_$Init$(objectCreate(protoOf(Segment)));
  }
  function Segment$Segment_init_$Init$_0(data, pos, limit, shareToken, owner, $this) {
    Segment.call($this);
    $this.g17_1 = data;
    $this.h17_1 = pos;
    $this.i17_1 = limit;
    $this.j17_1 = shareToken;
    $this.k17_1 = owner;
    return $this;
  }
  function Segment$Segment_init_$Create$_0(data, pos, limit, shareToken, owner) {
    return Segment$Segment_init_$Init$_0(data, pos, limit, shareToken, owner, objectCreate(protoOf(Segment)));
  }
  function Segment$Companion() {
    this.l19_1 = 8192;
    this.m19_1 = 1024;
  }
  protoOf(Segment$Companion).n19 = function () {
    return Segment$Segment_init_$Create$();
  };
  protoOf(Segment).q18 = function () {
    var tmp0_safe_receiver = this.j17_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o19();
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  };
  protoOf(Segment).t17 = function () {
    var tmp0_elvis_lhs = this.j17_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = SegmentPool$instance.p19();
      this.j17_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var t = tmp;
    var tmp_0 = this.h17_1;
    var tmp_1 = this.i17_1;
    // Inline function 'kotlin.also' call
    t.q19();
    return Segment$Segment_init_$Create$_0(this.g17_1, tmp_0, tmp_1, t, false);
  };
  protoOf(Segment).t18 = function () {
    var result = this.l17_1;
    if (!(this.m17_1 == null)) {
      ensureNotNull(this.m17_1).l17_1 = this.l17_1;
    }
    if (!(this.l17_1 == null)) {
      ensureNotNull(this.l17_1).m17_1 = this.m17_1;
    }
    this.l17_1 = null;
    this.m17_1 = null;
    return result;
  };
  protoOf(Segment).u17 = function (segment) {
    segment.m17_1 = this;
    segment.l17_1 = this.l17_1;
    if (!(this.l17_1 == null)) {
      ensureNotNull(this.l17_1).m17_1 = segment;
    }
    this.l17_1 = segment;
    return segment;
  };
  protoOf(Segment).r18 = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount > 0 && byteCount <= (this.i17_1 - this.h17_1 | 0))) {
      var message = 'byteCount out of range';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var prefix;
    if (byteCount >= 1024) {
      prefix = this.t17();
    } else {
      prefix = SegmentPool$instance.k18();
      var tmp0 = this.g17_1;
      var tmp2 = prefix.g17_1;
      var tmp5 = this.h17_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.h17_1 + byteCount | 0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
    }
    prefix.i17_1 = prefix.h17_1 + byteCount | 0;
    this.h17_1 = this.h17_1 + byteCount | 0;
    if (!(this.m17_1 == null)) {
      ensureNotNull(this.m17_1).u17(prefix);
    } else {
      prefix.l17_1 = this;
      this.m17_1 = prefix;
    }
    return prefix;
  };
  protoOf(Segment).v17 = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.m17_1 == null)) {
      var message = 'cannot compact';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if (!ensureNotNull(this.m17_1).k17_1)
      return this;
    var byteCount = this.i17_1 - this.h17_1 | 0;
    var availableByteCount = (8192 - ensureNotNull(this.m17_1).i17_1 | 0) + (ensureNotNull(this.m17_1).q18() ? 0 : ensureNotNull(this.m17_1).h17_1) | 0;
    if (byteCount > availableByteCount)
      return this;
    var predecessor = this.m17_1;
    this.s18(ensureNotNull(predecessor), byteCount);
    var successor = this.t18();
    // Inline function 'kotlin.check' call
    if (!(successor == null)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    SegmentPool$instance.a19(this);
    return predecessor;
  };
  protoOf(Segment).w18 = function (byte) {
    var _unary__edvuaz = this.i17_1;
    this.i17_1 = _unary__edvuaz + 1 | 0;
    this.g17_1[_unary__edvuaz] = byte;
  };
  protoOf(Segment).y18 = function (short) {
    var data = this.g17_1;
    var limit = this.i17_1;
    var _unary__edvuaz = limit;
    limit = _unary__edvuaz + 1 | 0;
    data[_unary__edvuaz] = toByte((short >>> 8 | 0) & 255);
    var _unary__edvuaz_0 = limit;
    limit = _unary__edvuaz_0 + 1 | 0;
    data[_unary__edvuaz_0] = toByte(short & 255);
    this.i17_1 = limit;
  };
  protoOf(Segment).o17 = function () {
    var _unary__edvuaz = this.h17_1;
    this.h17_1 = _unary__edvuaz + 1 | 0;
    return this.g17_1[_unary__edvuaz];
  };
  protoOf(Segment).q17 = function () {
    var data = this.g17_1;
    var pos = this.h17_1;
    var _unary__edvuaz = pos;
    pos = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp = (data[_unary__edvuaz] & 255) << 8;
    var _unary__edvuaz_0 = pos;
    pos = _unary__edvuaz_0 + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp$ret$1 = data[_unary__edvuaz_0] & 255;
    var s = toShort(tmp | tmp$ret$1);
    this.h17_1 = pos;
    return s;
  };
  protoOf(Segment).s18 = function (sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!sink.k17_1) {
      var message = 'only owner can write';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if ((sink.i17_1 + byteCount | 0) > 8192) {
      if (sink.q18())
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0();
      if (((sink.i17_1 + byteCount | 0) - sink.h17_1 | 0) > 8192)
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0();
      var tmp0 = sink.g17_1;
      var tmp2 = sink.g17_1;
      var tmp5 = sink.h17_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = sink.i17_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
      sink.i17_1 = sink.i17_1 - sink.h17_1 | 0;
      sink.h17_1 = 0;
    }
    var tmp0_0 = this.g17_1;
    var tmp2_0 = sink.g17_1;
    var tmp4 = sink.i17_1;
    var tmp6 = this.h17_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = this.h17_1 + byteCount | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex_0);
    sink.i17_1 = sink.i17_1 + byteCount | 0;
    this.h17_1 = this.h17_1 + byteCount | 0;
  };
  protoOf(Segment).b18 = function (dst, dstStartOffset, dstEndOffset) {
    var len = dstEndOffset - dstStartOffset | 0;
    var tmp0 = this.g17_1;
    var tmp6 = this.h17_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.h17_1 + len | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0, dst, dstStartOffset, tmp6, endIndex);
    this.h17_1 = this.h17_1 + len | 0;
  };
  protoOf(Segment).n18 = function (src, srcStartOffset, srcEndOffset) {
    var tmp2 = this.g17_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = this.i17_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(src, tmp2, destinationOffset, srcStartOffset, srcEndOffset);
    this.i17_1 = this.i17_1 + (srcEndOffset - srcStartOffset | 0) | 0;
  };
  protoOf(Segment).d1 = function () {
    return this.i17_1 - this.h17_1 | 0;
  };
  protoOf(Segment).m18 = function () {
    return this.g17_1.length - this.i17_1 | 0;
  };
  protoOf(Segment).r19 = function (readOnly) {
    return this.g17_1;
  };
  protoOf(Segment).y17 = function (index) {
    return this.g17_1[this.h17_1 + index | 0];
  };
  protoOf(Segment).s19 = function (index, value) {
    this.g17_1[this.i17_1 + index | 0] = value;
  };
  protoOf(Segment).t19 = function (index, b0, b1) {
    var d = this.g17_1;
    var l = this.i17_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
  };
  protoOf(Segment).u19 = function (index, b0, b1, b2) {
    var d = this.g17_1;
    var l = this.i17_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
  };
  protoOf(Segment).v19 = function (index, b0, b1, b2, b3) {
    var d = this.g17_1;
    var l = this.i17_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
    d[(l + index | 0) + 3 | 0] = b3;
  };
  function Segment() {
    this.h17_1 = 0;
    this.i17_1 = 0;
    this.j17_1 = null;
    this.k17_1 = false;
    this.l17_1 = null;
    this.m17_1 = null;
  }
  function isEmpty(_this__u8e3s4) {
    return _this__u8e3s4.d1() === 0;
  }
  function SegmentCopyTracker() {
  }
  var AlwaysSharedCopyTracker$instance;
  function AlwaysSharedCopyTracker$getInstance() {
    if (AlwaysSharedCopyTracker$instance == null)
      new AlwaysSharedCopyTracker();
    return AlwaysSharedCopyTracker$instance;
  }
  function AlwaysSharedCopyTracker() {
    AlwaysSharedCopyTracker$instance = this;
    SegmentCopyTracker.call(this);
  }
  protoOf(AlwaysSharedCopyTracker).o19 = function () {
    return true;
  };
  protoOf(AlwaysSharedCopyTracker).q19 = function () {
    return Unit$instance;
  };
  function indexOf_0(_this__u8e3s4, byte, startOffset, endOffset) {
    // Inline function 'kotlin.require' call
    if (!(0 <= startOffset ? startOffset < _this__u8e3s4.d1() : false)) {
      var message = '' + startOffset;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(startOffset <= endOffset ? endOffset <= _this__u8e3s4.d1() : false)) {
      var message_0 = '' + endOffset;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var p = _this__u8e3s4.h17_1;
    var data = _this__u8e3s4.r19(true);
    var inductionVariable = startOffset;
    if (inductionVariable < endOffset)
      do {
        var idx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (data[p + idx | 0] === byte) {
          return idx;
        }
      }
       while (inductionVariable < endOffset);
    return -1;
  }
  function Sink() {
  }
  function Source() {
  }
  function readByteArray(_this__u8e3s4) {
    return readByteArrayImpl(_this__u8e3s4, -1);
  }
  function readByteArray_0(_this__u8e3s4, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    var byteCount_0 = fromInt(byteCount);
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount_0, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount_0.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return readByteArrayImpl(_this__u8e3s4, byteCount);
  }
  function indexOf_1(_this__u8e3s4, byte, startIndex, endIndex) {
    startIndex = startIndex === VOID ? new Long(0, 0) : startIndex;
    endIndex = endIndex === VOID ? new Long(-1, 2147483647) : endIndex;
    // Inline function 'kotlin.require' call
    if (!(compare(new Long(0, 0), startIndex) <= 0 ? compare(startIndex, endIndex) <= 0 : false)) {
      var tmp;
      if (compare(endIndex, new Long(0, 0)) < 0) {
        tmp = 'startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') should be non negative';
      } else {
        tmp = 'startIndex (' + startIndex.toString() + ') is not within the range [0..endIndex(' + endIndex.toString() + '))';
      }
      var message = tmp;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (equalsLong(startIndex, endIndex))
      return new Long(-1, -1);
    var offset = startIndex;
    $l$loop: while (true) {
      var tmp_0;
      if (compare(offset, endIndex) < 0) {
        // Inline function 'kotlin.Long.plus' call
        var this_0 = offset;
        var tmp$ret$2 = add(this_0, fromInt(1));
        tmp_0 = _this__u8e3s4.e17(tmp$ret$2);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop;
      }
      var tmp_1 = _this__u8e3s4.b17();
      var tmp_2 = offset;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = _this__u8e3s4.b17().d1();
      var tmp$ret$3 = compare(endIndex, b) <= 0 ? endIndex : b;
      var idx = indexOf(tmp_1, byte, tmp_2, tmp$ret$3);
      if (!equalsLong(idx, new Long(-1, -1))) {
        return idx;
      }
      offset = _this__u8e3s4.b17().d1();
    }
    return new Long(-1, -1);
  }
  function readByteArrayImpl(_this__u8e3s4, size) {
    var arraySize = size;
    if (size === -1) {
      var fetchSize = new Long(2147483647, 0);
      while (compare(_this__u8e3s4.b17().d1(), new Long(2147483647, 0)) < 0 && _this__u8e3s4.e17(fetchSize)) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = fetchSize;
        fetchSize = multiply(this_0, fromInt(2));
      }
      // Inline function 'kotlin.check' call
      if (!(compare(_this__u8e3s4.b17().d1(), new Long(2147483647, 0)) < 0)) {
        var message = "Can't create an array of size " + _this__u8e3s4.b17().d1().toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
      arraySize = convertToInt(_this__u8e3s4.b17().d1());
    } else {
      _this__u8e3s4.d17(fromInt(size));
    }
    var array = new Int8Array(arraySize);
    readTo(_this__u8e3s4.b17(), array);
    return array;
  }
  function readTo(_this__u8e3s4, sink, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? sink.length : endIndex;
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var offset = startIndex;
    while (offset < endIndex) {
      var bytesRead = _this__u8e3s4.a18(sink, offset, endIndex);
      if (bytesRead === -1) {
        throw EOFException$EOFException_init_$Create$_0('Source exhausted before reading ' + (endIndex - startIndex | 0) + ' bytes. ' + ('Only ' + bytesRead + ' bytes were read.'));
      }
      offset = offset + bytesRead | 0;
    }
  }
  function readString(_this__u8e3s4, byteCount) {
    _this__u8e3s4.d17(byteCount);
    return commonReadUtf8(_this__u8e3s4.b17(), byteCount);
  }
  function readString_0(_this__u8e3s4) {
    return commonReadUtf8(_this__u8e3s4, _this__u8e3s4.d1());
  }
  function readString_1(_this__u8e3s4) {
    _this__u8e3s4.e17(new Long(-1, 2147483647));
    return commonReadUtf8(_this__u8e3s4.b17(), _this__u8e3s4.b17().d1());
  }
  function writeString(_this__u8e3s4, string, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? string.length : endIndex;
    // Inline function 'kotlinx.io.checkBounds' call
    var size = string.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    // Inline function 'kotlinx.io.writeToInternalBuffer' call
    // Inline function 'kotlinx.io.commonWriteUtf8' call
    var this_0 = _this__u8e3s4.b17();
    var i = startIndex;
    while (i < endIndex) {
      var p0 = i;
      // Inline function 'kotlin.code' call
      var this_1 = charCodeAt(string, p0);
      var c = Char$toInt_impl_972ymf(this_1);
      if (c < 128) {
        $l$block_0: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail = this_0.h18(1);
          var ctx = get_SegmentWriteContextImpl();
          var segmentOffset = -i | 0;
          // Inline function 'kotlin.comparisons.minOf' call
          var b = i + tail.m18() | 0;
          var runLimit = Math.min(endIndex, b);
          var _unary__edvuaz = i;
          i = _unary__edvuaz + 1 | 0;
          ctx.z19(tail, segmentOffset + _unary__edvuaz | 0, toByte(c));
          $l$loop: while (i < runLimit) {
            var p0_0 = i;
            // Inline function 'kotlin.code' call
            var this_2 = charCodeAt(string, p0_0);
            c = Char$toInt_impl_972ymf(this_2);
            if (c >= 128)
              break $l$loop;
            var _unary__edvuaz_0 = i;
            i = _unary__edvuaz_0 + 1 | 0;
            ctx.z19(tail, segmentOffset + _unary__edvuaz_0 | 0, toByte(c));
          }
          var bytesWritten = i + segmentOffset | 0;
          if (bytesWritten === 1) {
            tail.i17_1 = tail.i17_1 + bytesWritten | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_3 = this_0.a17_1;
            this_0.a17_1 = add(this_3, fromInt(bytesWritten));
            break $l$block_0;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten ? bytesWritten <= tail.m18() : false)) {
            var message = 'Invalid number of bytes written: ' + bytesWritten + '. Should be in 0..' + tail.m18();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
          }
          if (!(bytesWritten === 0)) {
            tail.i17_1 = tail.i17_1 + bytesWritten | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_4 = this_0.a17_1;
            this_0.a17_1 = add(this_4, fromInt(bytesWritten));
            break $l$block_0;
          }
          if (isEmpty(tail)) {
            this_0.b19();
          }
        }
      } else if (c < 2048) {
        $l$block_2: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail_0 = this_0.h18(2);
          get_SegmentWriteContextImpl().y19(tail_0, 0, toByte(c >> 6 | 192), toByte(c & 63 | 128));
          var bytesWritten_0 = 2;
          if (bytesWritten_0 === 2) {
            tail_0.i17_1 = tail_0.i17_1 + bytesWritten_0 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_5 = this_0.a17_1;
            this_0.a17_1 = add(this_5, fromInt(bytesWritten_0));
            break $l$block_2;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten_0 ? bytesWritten_0 <= tail_0.m18() : false)) {
            var message_0 = 'Invalid number of bytes written: ' + bytesWritten_0 + '. Should be in 0..' + tail_0.m18();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
          }
          if (!(bytesWritten_0 === 0)) {
            tail_0.i17_1 = tail_0.i17_1 + bytesWritten_0 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_6 = this_0.a17_1;
            this_0.a17_1 = add(this_6, fromInt(bytesWritten_0));
            break $l$block_2;
          }
          if (isEmpty(tail_0)) {
            this_0.b19();
          }
        }
        i = i + 1 | 0;
      } else if (c < 55296 || c > 57343) {
        $l$block_4: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail_1 = this_0.h18(3);
          get_SegmentWriteContextImpl().x19(tail_1, 0, toByte(c >> 12 | 224), toByte(c >> 6 & 63 | 128), toByte(c & 63 | 128));
          var bytesWritten_1 = 3;
          if (bytesWritten_1 === 3) {
            tail_1.i17_1 = tail_1.i17_1 + bytesWritten_1 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_7 = this_0.a17_1;
            this_0.a17_1 = add(this_7, fromInt(bytesWritten_1));
            break $l$block_4;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten_1 ? bytesWritten_1 <= tail_1.m18() : false)) {
            var message_1 = 'Invalid number of bytes written: ' + bytesWritten_1 + '. Should be in 0..' + tail_1.m18();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
          }
          if (!(bytesWritten_1 === 0)) {
            tail_1.i17_1 = tail_1.i17_1 + bytesWritten_1 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_8 = this_0.a17_1;
            this_0.a17_1 = add(this_8, fromInt(bytesWritten_1));
            break $l$block_4;
          }
          if (isEmpty(tail_1)) {
            this_0.b19();
          }
        }
        i = i + 1 | 0;
      } else {
        var tmp;
        if ((i + 1 | 0) < endIndex) {
          var p0_1 = i + 1 | 0;
          // Inline function 'kotlin.code' call
          var this_9 = charCodeAt(string, p0_1);
          tmp = Char$toInt_impl_972ymf(this_9);
        } else {
          tmp = 0;
        }
        var low = tmp;
        if (c > 56319 || !(56320 <= low ? low <= 57343 : false)) {
          // Inline function 'kotlin.code' call
          var this_10 = Char$__init__impl__fq95zl(63);
          var tmp$ret$29 = Char$toInt_impl_972ymf(this_10);
          this_0.v18(toByte(tmp$ret$29));
          i = i + 1 | 0;
        } else {
          var codePoint = 65536 + ((c & 1023) << 10 | low & 1023) | 0;
          $l$block_6: {
            // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
            var tail_2 = this_0.h18(4);
            get_SegmentWriteContextImpl().w19(tail_2, 0, toByte(codePoint >> 18 | 240), toByte(codePoint >> 12 & 63 | 128), toByte(codePoint >> 6 & 63 | 128), toByte(codePoint & 63 | 128));
            var bytesWritten_2 = 4;
            if (bytesWritten_2 === 4) {
              tail_2.i17_1 = tail_2.i17_1 + bytesWritten_2 | 0;
              // Inline function 'kotlin.Long.plus' call
              var this_11 = this_0.a17_1;
              this_0.a17_1 = add(this_11, fromInt(bytesWritten_2));
              break $l$block_6;
            }
            // Inline function 'kotlin.check' call
            if (!(0 <= bytesWritten_2 ? bytesWritten_2 <= tail_2.m18() : false)) {
              var message_2 = 'Invalid number of bytes written: ' + bytesWritten_2 + '. Should be in 0..' + tail_2.m18();
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_2));
            }
            if (!(bytesWritten_2 === 0)) {
              tail_2.i17_1 = tail_2.i17_1 + bytesWritten_2 | 0;
              // Inline function 'kotlin.Long.plus' call
              var this_12 = this_0.a17_1;
              this_0.a17_1 = add(this_12, fromInt(bytesWritten_2));
              break $l$block_6;
            }
            if (isEmpty(tail_2)) {
              this_0.b19();
            }
          }
          i = i + 2 | 0;
        }
      }
    }
    _this__u8e3s4.r17();
  }
  function commonReadUtf8(_this__u8e3s4, byteCount) {
    if (equalsLong(byteCount, new Long(0, 0)))
      return '';
    // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
    var curr = _this__u8e3s4.y16_1;
    while (!(curr == null)) {
      get_SegmentReadContextImpl();
      if (compare(fromInt(curr.d1()), byteCount) >= 0) {
        var result = '';
        // Inline function 'kotlinx.io.unsafe.withData' call
        var tmp0 = curr.r19(true);
        var tmp2 = curr.h17_1;
        var tmp0_0 = curr.i17_1;
        // Inline function 'kotlin.math.min' call
        var b = tmp2 + convertToInt(byteCount) | 0;
        var tmp$ret$4 = Math.min(tmp0_0, b);
        result = commonToUtf8String(tmp0, tmp2, tmp$ret$4);
        _this__u8e3s4.z17(byteCount);
        return result;
      }
      return commonToUtf8String(readByteArray_0(_this__u8e3s4, convertToInt(byteCount)));
    }
    // Inline function 'kotlin.error' call
    var message = 'Unreacheable';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function commonToUtf8String(_this__u8e3s4, beginIndex, endIndex) {
    beginIndex = beginIndex === VOID ? 0 : beginIndex;
    endIndex = endIndex === VOID ? _this__u8e3s4.length : endIndex;
    if (beginIndex < 0 || endIndex > _this__u8e3s4.length || beginIndex > endIndex) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('size=' + _this__u8e3s4.length + ' beginIndex=' + beginIndex + ' endIndex=' + endIndex);
    }
    var chars = charArray(endIndex - beginIndex | 0);
    var length = 0;
    // Inline function 'kotlinx.io.internal.processUtf16Chars' call
    var index = beginIndex;
    while (index < endIndex) {
      var b0 = _this__u8e3s4[index];
      if (b0 >= 0) {
        var c = numberToChar(b0);
        var _unary__edvuaz = length;
        length = _unary__edvuaz + 1 | 0;
        chars[_unary__edvuaz] = c;
        index = index + 1 | 0;
        while (index < endIndex && _this__u8e3s4[index] >= 0) {
          var _unary__edvuaz_0 = index;
          index = _unary__edvuaz_0 + 1 | 0;
          var c_0 = numberToChar(_this__u8e3s4[_unary__edvuaz_0]);
          var _unary__edvuaz_1 = length;
          length = _unary__edvuaz_1 + 1 | 0;
          chars[_unary__edvuaz_1] = c_0;
        }
      } else {
        // Inline function 'kotlinx.io.shr' call
        if (b0 >> 5 === -2) {
          var tmp = index;
          var tmp2 = index;
          var tmp$ret$4;
          $l$block_0: {
            // Inline function 'kotlinx.io.internal.process2Utf8Bytes' call
            if (endIndex <= (tmp2 + 1 | 0)) {
              var c_1 = numberToChar(65533);
              var _unary__edvuaz_2 = length;
              length = _unary__edvuaz_2 + 1 | 0;
              chars[_unary__edvuaz_2] = c_1;
              tmp$ret$4 = 1;
              break $l$block_0;
            }
            var b0_0 = _this__u8e3s4[tmp2];
            var b1 = _this__u8e3s4[tmp2 + 1 | 0];
            // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
            // Inline function 'kotlinx.io.and' call
            if (!((b1 & 192) === 128)) {
              var c_2 = numberToChar(65533);
              var _unary__edvuaz_3 = length;
              length = _unary__edvuaz_3 + 1 | 0;
              chars[_unary__edvuaz_3] = c_2;
              tmp$ret$4 = 1;
              break $l$block_0;
            }
            var codePoint = 3968 ^ b1 ^ b0_0 << 6;
            if (codePoint < 128) {
              var c_3 = numberToChar(65533);
              var _unary__edvuaz_4 = length;
              length = _unary__edvuaz_4 + 1 | 0;
              chars[_unary__edvuaz_4] = c_3;
            } else {
              var c_4 = numberToChar(codePoint);
              var _unary__edvuaz_5 = length;
              length = _unary__edvuaz_5 + 1 | 0;
              chars[_unary__edvuaz_5] = c_4;
            }
            tmp$ret$4 = 2;
          }
          index = tmp + tmp$ret$4 | 0;
        } else {
          // Inline function 'kotlinx.io.shr' call
          if (b0 >> 4 === -2) {
            var tmp_0 = index;
            var tmp2_0 = index;
            var tmp$ret$16;
            $l$block_4: {
              // Inline function 'kotlinx.io.internal.process3Utf8Bytes' call
              if (endIndex <= (tmp2_0 + 2 | 0)) {
                var c_5 = numberToChar(65533);
                var _unary__edvuaz_6 = length;
                length = _unary__edvuaz_6 + 1 | 0;
                chars[_unary__edvuaz_6] = c_5;
                var tmp_1;
                if (endIndex <= (tmp2_0 + 1 | 0)) {
                  tmp_1 = true;
                } else {
                  // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                  // Inline function 'kotlinx.io.and' call
                  tmp_1 = !((_this__u8e3s4[tmp2_0 + 1 | 0] & 192) === 128);
                }
                if (tmp_1) {
                  tmp$ret$16 = 1;
                  break $l$block_4;
                } else {
                  tmp$ret$16 = 2;
                  break $l$block_4;
                }
              }
              var b0_1 = _this__u8e3s4[tmp2_0];
              var b1_0 = _this__u8e3s4[tmp2_0 + 1 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b1_0 & 192) === 128)) {
                var c_6 = numberToChar(65533);
                var _unary__edvuaz_7 = length;
                length = _unary__edvuaz_7 + 1 | 0;
                chars[_unary__edvuaz_7] = c_6;
                tmp$ret$16 = 1;
                break $l$block_4;
              }
              var b2 = _this__u8e3s4[tmp2_0 + 2 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b2 & 192) === 128)) {
                var c_7 = numberToChar(65533);
                var _unary__edvuaz_8 = length;
                length = _unary__edvuaz_8 + 1 | 0;
                chars[_unary__edvuaz_8] = c_7;
                tmp$ret$16 = 2;
                break $l$block_4;
              }
              var codePoint_0 = -123008 ^ b2 ^ b1_0 << 6 ^ b0_1 << 12;
              if (codePoint_0 < 2048) {
                var c_8 = numberToChar(65533);
                var _unary__edvuaz_9 = length;
                length = _unary__edvuaz_9 + 1 | 0;
                chars[_unary__edvuaz_9] = c_8;
              } else if (55296 <= codePoint_0 ? codePoint_0 <= 57343 : false) {
                var c_9 = numberToChar(65533);
                var _unary__edvuaz_10 = length;
                length = _unary__edvuaz_10 + 1 | 0;
                chars[_unary__edvuaz_10] = c_9;
              } else {
                var c_10 = numberToChar(codePoint_0);
                var _unary__edvuaz_11 = length;
                length = _unary__edvuaz_11 + 1 | 0;
                chars[_unary__edvuaz_11] = c_10;
              }
              tmp$ret$16 = 3;
            }
            index = tmp_0 + tmp$ret$16 | 0;
          } else {
            // Inline function 'kotlinx.io.shr' call
            if (b0 >> 3 === -2) {
              var tmp_2 = index;
              var tmp2_1 = index;
              var tmp$ret$36;
              $l$block_10: {
                // Inline function 'kotlinx.io.internal.process4Utf8Bytes' call
                if (endIndex <= (tmp2_1 + 3 | 0)) {
                  if (!(65533 === 65533)) {
                    var c_11 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_12 = length;
                    length = _unary__edvuaz_12 + 1 | 0;
                    chars[_unary__edvuaz_12] = c_11;
                    var c_12 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_13 = length;
                    length = _unary__edvuaz_13 + 1 | 0;
                    chars[_unary__edvuaz_13] = c_12;
                  } else {
                    var c_13 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_14 = length;
                    length = _unary__edvuaz_14 + 1 | 0;
                    chars[_unary__edvuaz_14] = c_13;
                  }
                  var tmp_3;
                  if (endIndex <= (tmp2_1 + 1 | 0)) {
                    tmp_3 = true;
                  } else {
                    // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                    // Inline function 'kotlinx.io.and' call
                    tmp_3 = !((_this__u8e3s4[tmp2_1 + 1 | 0] & 192) === 128);
                  }
                  if (tmp_3) {
                    tmp$ret$36 = 1;
                    break $l$block_10;
                  } else {
                    var tmp_4;
                    if (endIndex <= (tmp2_1 + 2 | 0)) {
                      tmp_4 = true;
                    } else {
                      // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                      // Inline function 'kotlinx.io.and' call
                      tmp_4 = !((_this__u8e3s4[tmp2_1 + 2 | 0] & 192) === 128);
                    }
                    if (tmp_4) {
                      tmp$ret$36 = 2;
                      break $l$block_10;
                    } else {
                      tmp$ret$36 = 3;
                      break $l$block_10;
                    }
                  }
                }
                var b0_2 = _this__u8e3s4[tmp2_1];
                var b1_1 = _this__u8e3s4[tmp2_1 + 1 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b1_1 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_14 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_15 = length;
                    length = _unary__edvuaz_15 + 1 | 0;
                    chars[_unary__edvuaz_15] = c_14;
                    var c_15 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_16 = length;
                    length = _unary__edvuaz_16 + 1 | 0;
                    chars[_unary__edvuaz_16] = c_15;
                  } else {
                    var c_16 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_17 = length;
                    length = _unary__edvuaz_17 + 1 | 0;
                    chars[_unary__edvuaz_17] = c_16;
                  }
                  tmp$ret$36 = 1;
                  break $l$block_10;
                }
                var b2_0 = _this__u8e3s4[tmp2_1 + 2 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b2_0 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_17 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_18 = length;
                    length = _unary__edvuaz_18 + 1 | 0;
                    chars[_unary__edvuaz_18] = c_17;
                    var c_18 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_19 = length;
                    length = _unary__edvuaz_19 + 1 | 0;
                    chars[_unary__edvuaz_19] = c_18;
                  } else {
                    var c_19 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_20 = length;
                    length = _unary__edvuaz_20 + 1 | 0;
                    chars[_unary__edvuaz_20] = c_19;
                  }
                  tmp$ret$36 = 2;
                  break $l$block_10;
                }
                var b3 = _this__u8e3s4[tmp2_1 + 3 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b3 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_20 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_21 = length;
                    length = _unary__edvuaz_21 + 1 | 0;
                    chars[_unary__edvuaz_21] = c_20;
                    var c_21 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_22 = length;
                    length = _unary__edvuaz_22 + 1 | 0;
                    chars[_unary__edvuaz_22] = c_21;
                  } else {
                    var c_22 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_23 = length;
                    length = _unary__edvuaz_23 + 1 | 0;
                    chars[_unary__edvuaz_23] = c_22;
                  }
                  tmp$ret$36 = 3;
                  break $l$block_10;
                }
                var codePoint_1 = 3678080 ^ b3 ^ b2_0 << 6 ^ b1_1 << 12 ^ b0_2 << 18;
                if (codePoint_1 > 1114111) {
                  if (!(65533 === 65533)) {
                    var c_23 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_24 = length;
                    length = _unary__edvuaz_24 + 1 | 0;
                    chars[_unary__edvuaz_24] = c_23;
                    var c_24 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_25 = length;
                    length = _unary__edvuaz_25 + 1 | 0;
                    chars[_unary__edvuaz_25] = c_24;
                  } else {
                    var c_25 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_26 = length;
                    length = _unary__edvuaz_26 + 1 | 0;
                    chars[_unary__edvuaz_26] = c_25;
                  }
                } else if (55296 <= codePoint_1 ? codePoint_1 <= 57343 : false) {
                  if (!(65533 === 65533)) {
                    var c_26 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_27 = length;
                    length = _unary__edvuaz_27 + 1 | 0;
                    chars[_unary__edvuaz_27] = c_26;
                    var c_27 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_28 = length;
                    length = _unary__edvuaz_28 + 1 | 0;
                    chars[_unary__edvuaz_28] = c_27;
                  } else {
                    var c_28 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_29 = length;
                    length = _unary__edvuaz_29 + 1 | 0;
                    chars[_unary__edvuaz_29] = c_28;
                  }
                } else if (codePoint_1 < 65536) {
                  if (!(65533 === 65533)) {
                    var c_29 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_30 = length;
                    length = _unary__edvuaz_30 + 1 | 0;
                    chars[_unary__edvuaz_30] = c_29;
                    var c_30 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_31 = length;
                    length = _unary__edvuaz_31 + 1 | 0;
                    chars[_unary__edvuaz_31] = c_30;
                  } else {
                    var c_31 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_32 = length;
                    length = _unary__edvuaz_32 + 1 | 0;
                    chars[_unary__edvuaz_32] = c_31;
                  }
                } else {
                  if (!(codePoint_1 === 65533)) {
                    var c_32 = numberToChar((codePoint_1 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_33 = length;
                    length = _unary__edvuaz_33 + 1 | 0;
                    chars[_unary__edvuaz_33] = c_32;
                    var c_33 = numberToChar((codePoint_1 & 1023) + 56320 | 0);
                    var _unary__edvuaz_34 = length;
                    length = _unary__edvuaz_34 + 1 | 0;
                    chars[_unary__edvuaz_34] = c_33;
                  } else {
                    var c_34 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_35 = length;
                    length = _unary__edvuaz_35 + 1 | 0;
                    chars[_unary__edvuaz_35] = c_34;
                  }
                }
                tmp$ret$36 = 4;
              }
              index = tmp_2 + tmp$ret$36 | 0;
            } else {
              var c_35 = Char$__init__impl__fq95zl(65533);
              var _unary__edvuaz_36 = length;
              length = _unary__edvuaz_36 + 1 | 0;
              chars[_unary__edvuaz_36] = c_35;
              index = index + 1 | 0;
            }
          }
        }
      }
    }
    return concatToString(chars, 0, length);
  }
  function get_SegmentReadContextImpl() {
    _init_properties_UnsafeBufferOperations_kt__xw75gy();
    return SegmentReadContextImpl;
  }
  var SegmentReadContextImpl;
  function get_SegmentWriteContextImpl() {
    _init_properties_UnsafeBufferOperations_kt__xw75gy();
    return SegmentWriteContextImpl;
  }
  var SegmentWriteContextImpl;
  var BufferIterationContextImpl;
  var UnsafeBufferOperations$instance;
  function UnsafeBufferOperations() {
  }
  function SegmentReadContextImpl$1() {
  }
  protoOf(SegmentReadContextImpl$1).z18 = function (segment, offset) {
    return segment.y17(offset);
  };
  function SegmentWriteContextImpl$1() {
  }
  protoOf(SegmentWriteContextImpl$1).z19 = function (segment, offset, value) {
    segment.s19(offset, value);
  };
  protoOf(SegmentWriteContextImpl$1).y19 = function (segment, offset, b0, b1) {
    segment.t19(offset, b0, b1);
  };
  protoOf(SegmentWriteContextImpl$1).x19 = function (segment, offset, b0, b1, b2) {
    segment.u19(offset, b0, b1, b2);
  };
  protoOf(SegmentWriteContextImpl$1).w19 = function (segment, offset, b0, b1, b2, b3) {
    segment.v19(offset, b0, b1, b2, b3);
  };
  function BufferIterationContextImpl$1() {
  }
  protoOf(BufferIterationContextImpl$1).z18 = function (segment, offset) {
    return get_SegmentReadContextImpl().z18(segment, offset);
  };
  var properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
  function _init_properties_UnsafeBufferOperations_kt__xw75gy() {
    var state = properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 0;
    try {
      SegmentReadContextImpl = new SegmentReadContextImpl$1();
      SegmentWriteContextImpl = new SegmentWriteContextImpl$1();
      BufferIterationContextImpl = new BufferIterationContextImpl$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 2;
      staticInitializationFailure(reason);
    }
  }
  function IOException$IOException_init_$Init$($this) {
    Exception$Exception_init_$Init$($this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$() {
    var tmp = IOException$IOException_init_$Init$(objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$);
    return tmp;
  }
  function IOException$IOException_init_$Init$_0(message, $this) {
    Exception$Exception_init_$Init$_0(message, $this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$_0(message) {
    var tmp = IOException$IOException_init_$Init$_0(message, objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$_0);
    return tmp;
  }
  function IOException$IOException_init_$Init$_1(message, cause, $this) {
    Exception$Exception_init_$Init$_1(message, cause, $this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$_1(message, cause) {
    var tmp = IOException$IOException_init_$Init$_1(message, cause, objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$_1);
    return tmp;
  }
  function IOException() {
    captureStack(this, IOException);
  }
  function EOFException$EOFException_init_$Init$($this) {
    IOException$IOException_init_$Init$($this);
    EOFException.call($this);
    return $this;
  }
  function EOFException$EOFException_init_$Create$() {
    var tmp = EOFException$EOFException_init_$Init$(objectCreate(protoOf(EOFException)));
    captureStack(tmp, EOFException$EOFException_init_$Create$);
    return tmp;
  }
  function EOFException$EOFException_init_$Init$_0(message, $this) {
    IOException$IOException_init_$Init$_0(message, $this);
    EOFException.call($this);
    return $this;
  }
  function EOFException$EOFException_init_$Create$_0(message) {
    var tmp = EOFException$EOFException_init_$Init$_0(message, objectCreate(protoOf(EOFException)));
    captureStack(tmp, EOFException$EOFException_init_$Create$_0);
    return tmp;
  }
  function EOFException() {
    captureStack(this, EOFException);
  }
  var SegmentPool$instance;
  function SegmentPool() {
    this.i18_1 = 0;
    this.j18_1 = 0;
  }
  protoOf(SegmentPool).k18 = function () {
    return Segment$Companion$instance.n19();
  };
  protoOf(SegmentPool).a19 = function (segment) {
  };
  protoOf(SegmentPool).p19 = function () {
    return AlwaysSharedCopyTracker$getInstance();
  };
  //region block: post-declaration
  protoOf(Buffer).o18 = write$default;
  //endregion
  //region block: init
  properties_initialized__Util_kt_67kc5b = 1;
  Segment$Companion$instance = new Segment$Companion();
  UnsafeBufferOperations$instance = new UnsafeBufferOperations();
  properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 1;
  SegmentPool$instance = new SegmentPool();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = EOFException$EOFException_init_$Create$_0;
  _.$_$.b = IOException$IOException_init_$Init$_0;
  _.$_$.c = IOException$IOException_init_$Create$_0;
  _.$_$.d = IOException$IOException_init_$Init$_1;
  _.$_$.e = IOException$IOException_init_$Create$_1;
  _.$_$.f = Buffer;
  _.$_$.g = IOException;
  _.$_$.h = Source;
  _.$_$.i = indexOf_1;
  _.$_$.j = readByteArray_0;
  _.$_$.k = readByteArray;
  _.$_$.l = readByteString;
  _.$_$.m = readString_1;
  _.$_$.n = readString;
  _.$_$.o = readString_0;
  _.$_$.p = writeString;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-io-kotlinx-io-core.js.map
