(function() {
  const fn = function() {
    'use strict';
    (function(root) {
      function now() {
        return new Date();
      }
    
      const force = false;
    
      if (typeof root._bokeh_onload_callbacks === "undefined" || force === true) {
        root._bokeh_onload_callbacks = [];
        root._bokeh_is_loading = undefined;
      }
    
    
    const element = document.getElementById("b88da7af-a250-4bb1-a14c-a1d19db9a7a4");
        if (element == null) {
          console.warn("Bokeh: autoload.js configured with elementid 'b88da7af-a250-4bb1-a14c-a1d19db9a7a4' but no matching script tag was found.")
        }
      function run_callbacks() {
        try {
          root._bokeh_onload_callbacks.forEach(function(callback) {
            if (callback != null)
              callback();
          });
        } finally {
          delete root._bokeh_onload_callbacks
        }
        console.debug("Bokeh: all callbacks have finished");
      }
    
      function load_libs(css_urls, js_urls, callback) {
        if (css_urls == null) css_urls = [];
        if (js_urls == null) js_urls = [];
    
        root._bokeh_onload_callbacks.push(callback);
        if (root._bokeh_is_loading > 0) {
          console.debug("Bokeh: BokehJS is being loaded, scheduling callback at", now());
          return null;
        }
        if (js_urls == null || js_urls.length === 0) {
          run_callbacks();
          return null;
        }
        console.debug("Bokeh: BokehJS not loaded, scheduling load and callback at", now());
        root._bokeh_is_loading = css_urls.length + js_urls.length;
    
        function on_load() {
          root._bokeh_is_loading--;
          if (root._bokeh_is_loading === 0) {
            console.debug("Bokeh: all BokehJS libraries/stylesheets loaded");
            run_callbacks()
          }
        }
    
        function on_error(url) {
          console.error("failed to load " + url);
        }
    
        for (let i = 0; i < css_urls.length; i++) {
          const url = css_urls[i];
          const element = document.createElement("link");
          element.onload = on_load;
          element.onerror = on_error.bind(null, url);
          element.rel = "stylesheet";
          element.type = "text/css";
          element.href = url;
          console.debug("Bokeh: injecting link tag for BokehJS stylesheet: ", url);
          document.body.appendChild(element);
        }
    
        for (let i = 0; i < js_urls.length; i++) {
          const url = js_urls[i];
          const element = document.createElement('script');
          element.onload = on_load;
          element.onerror = on_error.bind(null, url);
          element.async = false;
          element.src = url;
          console.debug("Bokeh: injecting script tag for BokehJS library: ", url);
          document.head.appendChild(element);
        }
      };
    
      function inject_raw_css(css) {
        const element = document.createElement("style");
        element.appendChild(document.createTextNode(css));
        document.body.appendChild(element);
      }
    
      const js_urls = ["https://cdn.bokeh.org/bokeh/release/bokeh-3.10.2.min.js", "https://cdn.bokeh.org/bokeh/release/bokeh-gl-3.10.2.min.js", "https://cdn.bokeh.org/bokeh/release/bokeh-widgets-3.10.2.min.js", "https://cdn.bokeh.org/bokeh/release/bokeh-tables-3.10.2.min.js", "https://cdn.bokeh.org/bokeh/release/bokeh-mathjax-3.10.2.min.js"];
      const css_urls = [];
    
      const inline_js = [    function(Bokeh) {
          Bokeh.set_log_level("info");
        },
        function(Bokeh) {
          (function() {
            const fn = function() {
              Bokeh.safely(function() {
                (function(root) {
                  function embed_document(root) {
                  const docs_json = '{"f865390c-1c78-4986-94ed-ef1c21d8747d":{"version":"3.10.2","title":"Bokeh Application","config":{"type":"object","name":"DocumentConfig","id":"p1006","attributes":{"notifications":{"type":"object","name":"Notifications","id":"p1007"}}},"roots":[{"type":"object","name":"Figure","id":"p1010","attributes":{"x_range":{"type":"object","name":"Range1d","id":"p1019","attributes":{"start":250,"end":1000}},"y_range":{"type":"object","name":"DataRange1d","id":"p1012"},"x_scale":{"type":"object","name":"LinearScale","id":"p1020"},"y_scale":{"type":"object","name":"LogScale","id":"p1021"},"title":{"type":"object","name":"Title","id":"p1017"},"renderers":[{"type":"object","name":"GlyphRenderer","id":"p1051","attributes":{"data_source":{"type":"object","name":"ColumnDataSource","id":"p1045","attributes":{"selected":{"type":"object","name":"Selection","id":"p1046","attributes":{"indices":[],"line_indices":[]}},"selection_policy":{"type":"object","name":"UnionRenderers","id":"p1047"},"data":{"type":"map","entries":[["index",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/xXTZYMIBgAA0NNx4nA67jhxjsPpjsPd4U6cuxOn7w6n2zZjYqFjoXMTC7HQNjYW2oKNJQu5ibFhhr19eD/hBQQEBGQhK9nITg5ykovc5CEvgeQjPwUoSBCFKEwRgilKMYpTgpKUojRlKEs5QgilPBUIoyKVqEwVwqlKBNWoTiQ1qEktoqhNHepSj/o0oCGNaEwTmtKM5rSgJa2IpjVtaEsMscTRjvZ0IJ4EOtKJznQhka4kkUwK3ehOD3qSSi9604e+9KM/A0gjnQwGMojBZDKEoQxjOCMYyShGM4axjGM8E5jIEzzJU0ziaSYzhWeYyjSmM4NneY7neYGZzGI2c5jLPOazgIUs4kVe4mVeYTFLWMoylrOClaxiNWtYyzpe5TXWs4GNbOJ13uBN3mIzW9jKNt7mHd7lPbazg53sYjd72Ms+3ucD9nOAD/mIgxziYz7hUz7jMEc4yjGOc4KTnOJzvuBLvuI0Z/iabzjLOb7lO77nB37kJ85zgZ/5hV/5jYtc4jJXuMo1fucPrnODm9ziT25zh7/4m7vc4z7/8IB/ecgjHvN//ixkJRvZyUFOcpGbPOQlkHzkpwAFCaIQhSlCMEUpRnFKUJJSlKYMZSlHCKGUpwJhVKQSlalCOFWJoBrViaQGNalFFLWpQ13qUZ8GNKQRjWlCU5rRnBa0pBXRtKYNbYkhljja0Z4OxJNARzrRmS4k0pUkkkmhG93pQU9S6UVv+tCXfvRnAGmkk8FABjGYTIYwlGEMZwQjGcVoxjCWcYxnAhP5D5ZAZj7gBQAA"},"shape":[376],"dtype":"int32","order":"little"}],["wavelength (nm)",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/w3RgUYdAABA0bctSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSTIzkyTZ4Z4vuJ+BQOCLbwI/AoGfBBFMCKGEEU4EkUQRTQyxxBFPAokkkUwKqaSRTgaZZJFNDrnkkU8BhRRRTAmllFFOBZVUUU0NtdRRTwONNNFMC6200U4HnXTRTQ+99NHPAIMMMcwIo4wxzgSTTDHNDLPMMc8CiyyxzAqrrLHOBptssc0Ou+yxzwGHHHHMCaeccc4Fl1xxzQ233HHPA4888cwLr7zxmz/85R/vfPDJF98EfoogggkhlDDCiSCSKKKJIZY44kkgkSSSSSGVNNLJIJMssskhlzzyKaCQIoopoZQyyqmgkiqqqaGWOuppoJEmmmmhlTba6aCTLrrpoZc++hlgkCGGGWGUMcaZYJIppplhljnmWWCRJZZZYZU11tlgky222WGXPfY54JAjjjnhlDPOueCSK6654ZY77nngkSeeeeGVN37zh7/8450PPvnim8Av/wkimBBCCSOcCCKJIpoYYokjngQSSSKZFFJJI50MMskimxxyySOfAgopopgSSimjnAoqqaKaGmqpo54GGmmimRZaaaOdDjrpopseeumjnwEGGWKYEUYZY5wJJplimhlmmWOeBRZZYpkVVlljnQ022WKbHXbZY58DDjnimBNOOeOcCy654pobbrnjngceeeKZF/4DCIdpB+AFAAA="},"shape":[376],"dtype":"int32","order":"little"}],["molar extinction coefficient for O2Hb (1/cm-M)",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/12Vf0zUZRzHH8wfmcxBpIUoHXNRTnM2mk3/sKc/LJusSTbyNsj7i9Fyi+OUA0R65OcRv467TE6NfefK6Zabjo1JM7uNYv5xNtuBcID55dclxQiCTESw43m/L7bun9c+n+fzeX9+PM8XhIj87s/KRYifQP++R9r23wKFd07b6uPH8H84Dx5egP+TJ5pyj3hrkZZzoPKDcpR2J2j7AhRJ9G9Hvuqjrh11ZEm0PvpSLz9EvYq/US97GnxvCkya1BR3J0BJ5pNXyT9ByXgVQp68DB1h/wv5u6Ev1s1Af54cR3018kD71c//4PwC+hN72a8BynnuNRPzSIP7NUHVwjmzyRXkN7yXDDIAfTmEeiqFrEQf/gnu5Qz7ywZFNe0sxMndzIvuU7K/H9hPA++5BfdrlvJen1uG+y1ermnbskrTHFoN7o3VNN5fC/vNOE1hjde80vOspmpZp+nvTNS0lW5EXnUy8p68CH8fKJygkbFJ+y1ZG6D3YL2mDCcg/x3U8a9Gfbn5Gfi3o19jJ9/jerwzuYZzX+BehviezuP+5Ud8T9/y3dwYl4v1ROrv4Nb74Gu/gddGwVdHZE7kF/50WDN1w5A84/P5QisHYb9hIm7wV23n5N6VaZFf67YB7Vfx/fJWIBBIj+nDeWJI5yee7oX9fC/iz/bAn9IDu/YOzie6td+X2Y06HV36PM3ehfhNXagzGQSLQVEd1HUD7iDyL8NOnw5Ct6wLnKP+edT3dYXQ76kB6F+/p3X9nkHolA2jzhHsR42F0dd+7k+O4XyBXMH95tG2Ik7dZF7MKPo4jP2GZ1mnm3vNNNFPCH2I/nt6fkejqfPCvwyi3lfoS3zHvpaxzirUV8l/oM929uNkvy+Nar3pMRPzPsL8gXTuyRLAvvN/xD4Xvsce0trQd/NV6IpL4O2vQcNA/MxZxN3wwe86jfyMU9BN8sJ/qAl82g3m1VPvc3CHC3obq6D3ZQX8ceXQqzkJvacU4sZPIK6zhP0cR1xRMeIOFuE8pxB2qxNxwon89ALE+47hfPoobCs566CuAzpvO1g3n37SRlrykR+y89wOXYeduvRLO/RS7dCLXbLF4i9yrr8H61K+9hvMN8lIPe2P1jfy/+tPf6eRfpHngF5kHv1dHTwKv5+Ux2iTsoB2Aed2Ii/I/dkKWaeQ+y6Cva0Y8SuPI9/kfbSXIN97gvGliD/yGeJ2KPgvKcRtPgm/m5wkD5TBf4WMvAs9Z0E58obLcX6gAvrXK6C7pRKsqYR/oJJ1q5BXzvd2pwp+SzVoIw3SJC0uzuOC7q4axCvSJC181zbST4paxEtS1UKnvZZ7rMO5UYc6CfWYs6qec9ZzrgbE5TXgvK0B+Y8bcP5uI+xzjYibbIQ/xQ2d/fwOc8lC0kU2kxcZ3+FG/hj9cU2ou7MJdbKacF5Eu47fu9GEeq2M76Tdz/ip6N8FD/SSPdB73YO+95GHyFyykHSRzeRF8hp5k+yl7gjrTND/0IO+Y7zocw2Z4IU/kX+/LF5+t17eE+O2Mi6FcS8wbi3jltNe8EB/bqmu/v81w/pT5Bj7HGDcbeZ1sO+2/80ZnTu6h+heInvS+h8wbw/zXmGd+Gg/3L9J+pfuTSz+FG0b72sX7zc2msf30ermO+U7sbq5J74X4Zb/AsA4vDfACwAA"},"shape":[376],"dtype":"float64","order":"little"}],["molar extinction coefficient for Hb (1/cm-M)",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/2VUaUxUZxR9dYmIGyrBJRbRVoM1cakabarNxZaorRqKbaPRViVqbNEIriwWH+ibN6gUh11AVpGdirQCrSGvaFxhZBOkVBxEURQtlEEFl/bNd27StL4/J3c799x7vxlJ0j/DC7LBG3iV/U4vRVzeBNSKGAe+Qt0aoJzHtvQa+cOA0kWOB3F8MdtcrxWDj+y4z2r0Jdc+waP1fy6Q1j+F3W0F1vwFv7VToLTvT4Hyk8fA0g7glUfAyWzfAUqbnwi/9IDr8sEje3UJvzYL/NqEbth26CvfA1Jij/DLM6BL1lif5zPhl76Gbi24F3mBmIfG8XzFjF9ibuk179WM/WjJvEefv0W95iK5CV4PoMUPuCGBsYTxBpC6Od/pLVFnWQBMWQuUg4CUyvYv/0XLlH6iLuUKUPPvL2yXwAHA3oGIbxwkcEOenUB6Nhg6Fw9B37qhArXHwwV6HHQQ2Bk6EnbYKOSfGC3Qod1RoMs8J4F0eAxsy1iBloXj4Z86QaC29W2BKSZngacnucDf+D8shG1JRJ78wTjUTUefY27QQz3QS66YT5uP+0kxeC+U3UJz9K+o7xbFH9e/JY3CntNQT5UV+relDvb1GsSLq2mL7Uupgv+H62TTKd2vhL2pEvG7FchPqUDcm20HzjtbCf61ZsSHMc9nVagfgT5ttdUib3lcDfK31Yp8eT3r8rwh8ts+qUe/+Q3If+8meKbzPCt/Rx/fJvBE/oH8s7eQ19gMtLdgH9csyA9rEUgr74i6oyNa4a9mDLsLe9k9gfKANtgaUA65D7/7A6BdO+JpQNnxIeytjMlAOZVxJ+PHjAauK2S+Bubv4L79uO801vMN9MmRrWKuXZfvQMdonse7BXs4j7l36fOLu69uFv5x2U3Iv30TexlSD71f1aIuqwqYU4H7J1xF/ZHL8O+/CHvvBaBvOfyXNPB4lsF/+hzqR/yK+PZS2LNLEB9VjHzrz7Cf/gScwLi4CHbAGdyxrxA8/oXg6T2NuB9j54+0Lry8x7WvAPF3Csi+Id1n0fJ8aglwLFiyJ49KnJVHnyflki1t3aUc8HZmk+4tcZ6XTed1d7gxizxtiU2ZyJuZiT4hp8BXn0FLbYTTMsCrnkTcmg5+r3Q66bPIvuF6GuoXpdE0m7CcVNJVtASMTcXchhT0GcTolgz9u5PQ59QJ8N1MhL7Biaibm0C2sezXx6M+9DjZaB3L4mCPjMOeNseSriLdpzQGOofFgGdjNHXo4yrFUeRrS3CMoqf62OW+kTTRtghzBPbXPwJzLTC9gaL/fBP6zTaBb4cJ+5sagf63IjDP5UjMXxcFtEZDT34s5hjDujf+i2Ke9+OgyxSLfZhjMKc9z+POcxxg/aWR/J4ikD+D5/A2gafyGPY56xjsKeEUaDvIwzC8A/NRYP0RYPNhYFso7j0mFPk7jcynYl8fqdijnYq+NQbMnWiAf6uB8wzYo6MBe3qoIK4pmKtAQTxPwfvJVZCXo2Cf2Qr0Zyl4V5lcd0rBXTO4Ll2BzjSuS1WgP5nzkxTWx/zxrCNOwT1imS9awV11PvG7OMN8v7GOKtZxW8GeniiYc7gB/Wby/B4G6PfluSMM4C3ivZg53s77GaCifqKKfSxU8c7WqNC3T4X+KBXvqJDvYFaxnwcq+F+o0DXciLxJRvz+5hqxvyVGvPNVRtR58F1XGLG/T9m/1Ij9urN/shF3k4yYt5nvHqKCfyjrjDVwX55Xv6f4nc3j/Z88xO/mEPi3H8Sc1SHQ9WEI/08F4z2sCoZOi4w+22Tkdx0Ab08QeKK/5/+z/cAbAci3+gPf9afnq1ozEr7woyt7y5LH79hH1ZObeoMC9tK1VPez3coeql3h5bDatJt073fnEneRnn3BJWsn382XrK/q/NrLfBCP2gF/7nZ6md1Vs6Lcm4b2m646NX5L/wDTFiqjwAsAAA=="},"shape":[376],"dtype":"float64","order":"little"}]]}}},"view":{"type":"object","name":"CDSView","id":"p1052","attributes":{"filter":{"type":"object","name":"AllIndices","id":"p1053"}}},"glyph":{"type":"object","name":"Line","id":"p1048","attributes":{"x":{"type":"field","field":"wavelength (nm)"},"y":{"type":"field","field":"molar extinction coefficient for Hb (1/cm-M)"},"line_color":"#1f77b4","line_width":2}},"nonselection_glyph":{"type":"object","name":"Line","id":"p1049","attributes":{"x":{"type":"field","field":"wavelength (nm)"},"y":{"type":"field","field":"molar extinction coefficient for Hb (1/cm-M)"},"line_color":"#1f77b4","line_alpha":0.1,"line_width":2}},"muted_glyph":{"type":"object","name":"Line","id":"p1050","attributes":{"x":{"type":"field","field":"wavelength (nm)"},"y":{"type":"field","field":"molar extinction coefficient for Hb (1/cm-M)"},"line_color":"#1f77b4","line_alpha":0.2,"line_width":2}}}},{"type":"object","name":"GlyphRenderer","id":"p1062","attributes":{"data_source":{"type":"object","name":"ColumnDataSource","id":"p1056","attributes":{"selected":{"type":"object","name":"Selection","id":"p1057","attributes":{"indices":[],"line_indices":[]}},"selection_policy":{"type":"object","name":"UnionRenderers","id":"p1058"},"data":{"type":"map","entries":[["index",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/xXTZYMIBgAA0NNx4nA67jhxjsPpjsPd4U6cuxOn7w6n2zZjYqFjoXMTC7HQNjYW2oKNJQu5ibFhhr19eD/hBQQEBGQhK9nITg5ykovc5CEvgeQjPwUoSBCFKEwRgilKMYpTgpKUojRlKEs5QgilPBUIoyKVqEwVwqlKBNWoTiQ1qEktoqhNHepSj/o0oCGNaEwTmtKM5rSgJa2IpjVtaEsMscTRjvZ0IJ4EOtKJznQhka4kkUwK3ehOD3qSSi9604e+9KM/A0gjnQwGMojBZDKEoQxjOCMYyShGM4axjGM8E5jIEzzJU0ziaSYzhWeYyjSmM4NneY7neYGZzGI2c5jLPOazgIUs4kVe4mVeYTFLWMoylrOClaxiNWtYyzpe5TXWs4GNbOJ13uBN3mIzW9jKNt7mHd7lPbazg53sYjd72Ms+3ucD9nOAD/mIgxziYz7hUz7jMEc4yjGOc4KTnOJzvuBLvuI0Z/iabzjLOb7lO77nB37kJ85zgZ/5hV/5jYtc4jJXuMo1fucPrnODm9ziT25zh7/4m7vc4z7/8IB/ecgjHvN//ixkJRvZyUFOcpGbPOQlkHzkpwAFCaIQhSlCMEUpRnFKUJJSlKYMZSlHCKGUpwJhVKQSlalCOFWJoBrViaQGNalFFLWpQ13qUZ8GNKQRjWlCU5rRnBa0pBXRtKYNbYkhljja0Z4OxJNARzrRmS4k0pUkkkmhG93pQU9S6UVv+tCXfvRnAGmkk8FABjGYTIYwlGEMZwQjGcVoxjCWcYxnAhP5D5ZAZj7gBQAA"},"shape":[376],"dtype":"int32","order":"little"}],["wavelength (nm)",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/w3RgUYdAABA0bctSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSTIzkyTZ4Z4vuJ+BQOCLbwI/AoGfBBFMCKGEEU4EkUQRTQyxxBFPAokkkUwKqaSRTgaZZJFNDrnkkU8BhRRRTAmllFFOBZVUUU0NtdRRTwONNNFMC6200U4HnXTRTQ+99NHPAIMMMcwIo4wxzgSTTDHNDLPMMc8CiyyxzAqrrLHOBptssc0Ou+yxzwGHHHHMCaeccc4Fl1xxzQ233HHPA4888cwLr7zxmz/85R/vfPDJF98EfoogggkhlDDCiSCSKKKJIZY44kkgkSSSSSGVNNLJIJMssskhlzzyKaCQIoopoZQyyqmgkiqqqaGWOuppoJEmmmmhlTba6aCTLrrpoZc++hlgkCGGGWGUMcaZYJIppplhljnmWWCRJZZZYZU11tlgky222WGXPfY54JAjjjnhlDPOueCSK6654ZY77nngkSeeeeGVN37zh7/8450PPvnim8Av/wkimBBCCSOcCCKJIpoYYokjngQSSSKZFFJJI50MMskimxxyySOfAgopopgSSimjnAoqqaKaGmqpo54GGmmimRZaaaOdDjrpopseeumjnwEGGWKYEUYZY5wJJplimhlmmWOeBRZZYpkVVlljnQ022WKbHXbZY58DDjnimBNOOeOcCy654pobbrnjngceeeKZF/4DCIdpB+AFAAA="},"shape":[376],"dtype":"int32","order":"little"}],["molar extinction coefficient for O2Hb (1/cm-M)",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/12Vf0zUZRzHH8wfmcxBpIUoHXNRTnM2mk3/sKc/LJusSTbyNsj7i9Fyi+OUA0R65OcRv467TE6NfefK6Zabjo1JM7uNYv5xNtuBcID55dclxQiCTESw43m/L7bun9c+n+fzeX9+PM8XhIj87s/KRYifQP++R9r23wKFd07b6uPH8H84Dx5egP+TJ5pyj3hrkZZzoPKDcpR2J2j7AhRJ9G9Hvuqjrh11ZEm0PvpSLz9EvYq/US97GnxvCkya1BR3J0BJ5pNXyT9ByXgVQp68DB1h/wv5u6Ev1s1Af54cR3018kD71c//4PwC+hN72a8BynnuNRPzSIP7NUHVwjmzyRXkN7yXDDIAfTmEeiqFrEQf/gnu5Qz7ywZFNe0sxMndzIvuU7K/H9hPA++5BfdrlvJen1uG+y1ermnbskrTHFoN7o3VNN5fC/vNOE1hjde80vOspmpZp+nvTNS0lW5EXnUy8p68CH8fKJygkbFJ+y1ZG6D3YL2mDCcg/x3U8a9Gfbn5Gfi3o19jJ9/jerwzuYZzX+BehviezuP+5Ud8T9/y3dwYl4v1ROrv4Nb74Gu/gddGwVdHZE7kF/50WDN1w5A84/P5QisHYb9hIm7wV23n5N6VaZFf67YB7Vfx/fJWIBBIj+nDeWJI5yee7oX9fC/iz/bAn9IDu/YOzie6td+X2Y06HV36PM3ehfhNXagzGQSLQVEd1HUD7iDyL8NOnw5Ct6wLnKP+edT3dYXQ76kB6F+/p3X9nkHolA2jzhHsR42F0dd+7k+O4XyBXMH95tG2Ik7dZF7MKPo4jP2GZ1mnm3vNNNFPCH2I/nt6fkejqfPCvwyi3lfoS3zHvpaxzirUV8l/oM929uNkvy+Nar3pMRPzPsL8gXTuyRLAvvN/xD4Xvsce0trQd/NV6IpL4O2vQcNA/MxZxN3wwe86jfyMU9BN8sJ/qAl82g3m1VPvc3CHC3obq6D3ZQX8ceXQqzkJvacU4sZPIK6zhP0cR1xRMeIOFuE8pxB2qxNxwon89ALE+47hfPoobCs566CuAzpvO1g3n37SRlrykR+y89wOXYeduvRLO/RS7dCLXbLF4i9yrr8H61K+9hvMN8lIPe2P1jfy/+tPf6eRfpHngF5kHv1dHTwKv5+Ux2iTsoB2Aed2Ii/I/dkKWaeQ+y6Cva0Y8SuPI9/kfbSXIN97gvGliD/yGeJ2KPgvKcRtPgm/m5wkD5TBf4WMvAs9Z0E58obLcX6gAvrXK6C7pRKsqYR/oJJ1q5BXzvd2pwp+SzVoIw3SJC0uzuOC7q4axCvSJC181zbST4paxEtS1UKnvZZ7rMO5UYc6CfWYs6qec9ZzrgbE5TXgvK0B+Y8bcP5uI+xzjYibbIQ/xQ2d/fwOc8lC0kU2kxcZ3+FG/hj9cU2ou7MJdbKacF5Eu47fu9GEeq2M76Tdz/ip6N8FD/SSPdB73YO+95GHyFyykHSRzeRF8hp5k+yl7gjrTND/0IO+Y7zocw2Z4IU/kX+/LF5+t17eE+O2Mi6FcS8wbi3jltNe8EB/bqmu/v81w/pT5Bj7HGDcbeZ1sO+2/80ZnTu6h+heInvS+h8wbw/zXmGd+Gg/3L9J+pfuTSz+FG0b72sX7zc2msf30ermO+U7sbq5J74X4Zb/AsA4vDfACwAA"},"shape":[376],"dtype":"float64","order":"little"}],["molar extinction coefficient for Hb (1/cm-M)",{"type":"ndarray","array":{"type":"bytes","data":"H4sIAAEAAAAA/2VUaUxUZxR9dYmIGyrBJRbRVoM1cakabarNxZaorRqKbaPRViVqbNEIriwWH+ibN6gUh11AVpGdirQCrSGvaFxhZBOkVBxEURQtlEEFl/bNd27StL4/J3c799x7vxlJ0j/DC7LBG3iV/U4vRVzeBNSKGAe+Qt0aoJzHtvQa+cOA0kWOB3F8MdtcrxWDj+y4z2r0Jdc+waP1fy6Q1j+F3W0F1vwFv7VToLTvT4Hyk8fA0g7glUfAyWzfAUqbnwi/9IDr8sEje3UJvzYL/NqEbth26CvfA1Jij/DLM6BL1lif5zPhl76Gbi24F3mBmIfG8XzFjF9ibuk179WM/WjJvEefv0W95iK5CV4PoMUPuCGBsYTxBpC6Od/pLVFnWQBMWQuUg4CUyvYv/0XLlH6iLuUKUPPvL2yXwAHA3oGIbxwkcEOenUB6Nhg6Fw9B37qhArXHwwV6HHQQ2Bk6EnbYKOSfGC3Qod1RoMs8J4F0eAxsy1iBloXj4Z86QaC29W2BKSZngacnucDf+D8shG1JRJ78wTjUTUefY27QQz3QS66YT5uP+0kxeC+U3UJz9K+o7xbFH9e/JY3CntNQT5UV+relDvb1GsSLq2mL7Uupgv+H62TTKd2vhL2pEvG7FchPqUDcm20HzjtbCf61ZsSHMc9nVagfgT5ttdUib3lcDfK31Yp8eT3r8rwh8ts+qUe/+Q3If+8meKbzPCt/Rx/fJvBE/oH8s7eQ19gMtLdgH9csyA9rEUgr74i6oyNa4a9mDLsLe9k9gfKANtgaUA65D7/7A6BdO+JpQNnxIeytjMlAOZVxJ+PHjAauK2S+Bubv4L79uO801vMN9MmRrWKuXZfvQMdonse7BXs4j7l36fOLu69uFv5x2U3Iv30TexlSD71f1aIuqwqYU4H7J1xF/ZHL8O+/CHvvBaBvOfyXNPB4lsF/+hzqR/yK+PZS2LNLEB9VjHzrz7Cf/gScwLi4CHbAGdyxrxA8/oXg6T2NuB9j54+0Lry8x7WvAPF3Csi+Id1n0fJ8aglwLFiyJ49KnJVHnyflki1t3aUc8HZmk+4tcZ6XTed1d7gxizxtiU2ZyJuZiT4hp8BXn0FLbYTTMsCrnkTcmg5+r3Q66bPIvuF6GuoXpdE0m7CcVNJVtASMTcXchhT0GcTolgz9u5PQ59QJ8N1MhL7Biaibm0C2sezXx6M+9DjZaB3L4mCPjMOeNseSriLdpzQGOofFgGdjNHXo4yrFUeRrS3CMoqf62OW+kTTRtghzBPbXPwJzLTC9gaL/fBP6zTaBb4cJ+5sagf63IjDP5UjMXxcFtEZDT34s5hjDujf+i2Ke9+OgyxSLfZhjMKc9z+POcxxg/aWR/J4ikD+D5/A2gafyGPY56xjsKeEUaDvIwzC8A/NRYP0RYPNhYFso7j0mFPk7jcynYl8fqdijnYq+NQbMnWiAf6uB8wzYo6MBe3qoIK4pmKtAQTxPwfvJVZCXo2Cf2Qr0Zyl4V5lcd0rBXTO4Ll2BzjSuS1WgP5nzkxTWx/zxrCNOwT1imS9awV11PvG7OMN8v7GOKtZxW8GeniiYc7gB/Wby/B4G6PfluSMM4C3ivZg53s77GaCifqKKfSxU8c7WqNC3T4X+KBXvqJDvYFaxnwcq+F+o0DXciLxJRvz+5hqxvyVGvPNVRtR58F1XGLG/T9m/1Ij9urN/shF3k4yYt5nvHqKCfyjrjDVwX55Xv6f4nc3j/Z88xO/mEPi3H8Sc1SHQ9WEI/08F4z2sCoZOi4w+22Tkdx0Ab08QeKK/5/+z/cAbAci3+gPf9afnq1ozEr7woyt7y5LH79hH1ZObeoMC9tK1VPez3coeql3h5bDatJt073fnEneRnn3BJWsn382XrK/q/NrLfBCP2gF/7nZ6md1Vs6Lcm4b2m646NX5L/wDTFiqjwAsAAA=="},"shape":[376],"dtype":"float64","order":"little"}]]}}},"view":{"type":"object","name":"CDSView","id":"p1063","attributes":{"filter":{"type":"object","name":"AllIndices","id":"p1064"}}},"glyph":{"type":"object","name":"Line","id":"p1059","attributes":{"x":{"type":"field","field":"wavelength (nm)"},"y":{"type":"field","field":"molar extinction coefficient for O2Hb (1/cm-M)"},"line_color":"tomato","line_width":2}},"nonselection_glyph":{"type":"object","name":"Line","id":"p1060","attributes":{"x":{"type":"field","field":"wavelength (nm)"},"y":{"type":"field","field":"molar extinction coefficient for O2Hb (1/cm-M)"},"line_color":"tomato","line_alpha":0.1,"line_width":2}},"muted_glyph":{"type":"object","name":"Line","id":"p1061","attributes":{"x":{"type":"field","field":"wavelength (nm)"},"y":{"type":"field","field":"molar extinction coefficient for O2Hb (1/cm-M)"},"line_color":"tomato","line_alpha":0.2,"line_width":2}}}}],"toolbar":{"type":"object","name":"Toolbar","id":"p1018","attributes":{"tools":[{"type":"object","name":"PanTool","id":"p1032"},{"type":"object","name":"WheelZoomTool","id":"p1033","attributes":{"renderers":"auto"}},{"type":"object","name":"BoxZoomTool","id":"p1034","attributes":{"overlay":{"type":"object","name":"BoxAnnotation","id":"p1035","attributes":{"syncable":false,"line_color":"black","line_alpha":1.0,"line_width":2,"line_dash":[4,4],"fill_color":"lightgrey","fill_alpha":0.5,"level":"overlay","visible":false,"left":{"type":"number","value":"nan"},"right":{"type":"number","value":"nan"},"top":{"type":"number","value":"nan"},"bottom":{"type":"number","value":"nan"},"left_units":"canvas","right_units":"canvas","top_units":"canvas","bottom_units":"canvas","handles":{"type":"object","name":"BoxInteractionHandles","id":"p1041","attributes":{"all":{"type":"object","name":"AreaVisuals","id":"p1040","attributes":{"fill_color":"white","hover_fill_color":"lightgray"}}}}}}}},{"type":"object","name":"SaveTool","id":"p1042"},{"type":"object","name":"ResetTool","id":"p1043"},{"type":"object","name":"HelpTool","id":"p1044"}]}},"left":[{"type":"object","name":"LogAxis","id":"p1027","attributes":{"ticker":{"type":"object","name":"LogTicker","id":"p1028","attributes":{"num_minor_ticks":10,"mantissas":[1,5]}},"formatter":{"type":"object","name":"LogTickFormatter","id":"p1029"},"axis_label":"extinction coefficient (1/cm-M)","major_label_policy":{"type":"object","name":"AllLabels","id":"p1030"}}}],"below":[{"type":"object","name":"LinearAxis","id":"p1022","attributes":{"ticker":{"type":"object","name":"BasicTicker","id":"p1023","attributes":{"mantissas":[1,2,5]}},"formatter":{"type":"object","name":"BasicTickFormatter","id":"p1024"},"axis_label":"wavelength (nm)","major_label_policy":{"type":"object","name":"AllLabels","id":"p1025"}}}],"center":[{"type":"object","name":"Grid","id":"p1026","attributes":{"axis":{"id":"p1022"}}},{"type":"object","name":"Grid","id":"p1031","attributes":{"dimension":1,"axis":{"id":"p1027"}}},{"type":"object","name":"Legend","id":"p1054","attributes":{"items":[{"type":"object","name":"LegendItem","id":"p1055","attributes":{"label":{"type":"value","value":"Hb"},"renderers":[{"id":"p1051"}]}},{"type":"object","name":"LegendItem","id":"p1065","attributes":{"label":{"type":"value","value":"O\\u2082Hb"},"renderers":[{"id":"p1062"}]}}]}}],"frame_width":400,"frame_height":200}}]}}';
                  const render_items = [{"docid":"f865390c-1c78-4986-94ed-ef1c21d8747d","roots":{"p1010":"b88da7af-a250-4bb1-a14c-a1d19db9a7a4"},"root_ids":["p1010"]}];
                  root.Bokeh.embed.embed_items(docs_json, render_items);
                  }
                  if (root.Bokeh !== undefined) {
                    embed_document(root);
                  } else {
                    let attempts = 0;
                    const timer = setInterval(function(root) {
                      if (root.Bokeh !== undefined) {
                        clearInterval(timer);
                        embed_document(root);
                      } else {
                        attempts++;
                        if (attempts > 100) {
                          clearInterval(timer);
                          console.log("Bokeh: ERROR: Unable to run BokehJS code because BokehJS library is missing");
                        }
                      }
                    }, 10, root)
                  }
                })(window);
              });
            };
            if (document.readyState != "loading") fn();
            else document.addEventListener("DOMContentLoaded", fn);
          })();
        },
    function(Bokeh) {
        }
      ];
    
      function run_inline_js() {
        for (let i = 0; i < inline_js.length; i++) {
          inline_js[i].call(root, root.Bokeh);
        }
      }
    
      if (root._bokeh_is_loading === 0) {
        console.debug("Bokeh: BokehJS loaded, going straight to plotting");
        run_inline_js();
      } else {
        load_libs(css_urls, js_urls, function() {
          console.debug("Bokeh: BokehJS plotting callback run at", now());
          run_inline_js();
        });
      }
    }(window));
  };
  if (document.readyState != "loading") fn();
  else document.addEventListener("DOMContentLoaded", fn);
})();